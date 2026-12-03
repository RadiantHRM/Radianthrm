import 'dotenv/config';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const MODEL_TEXT = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    (err as Error & { status?: number }).status = 500;
    throw err;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const status = (error as { status?: number })?.status;
      const isTransient = status === 429 || status === 503 || status === 500;
      if (!isTransient || attempt === maxRetries) {
        throw error;
      }
      const delayMs = 400 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function formatApiError(error: unknown): { status: number; message: string } {
  const rawMessage = error instanceof Error ? error.message : 'Unexpected server error.';
  const rawStatus = (error as { status?: number })?.status;
  const lower = rawMessage.toLowerCase();

  if (!process.env.GEMINI_API_KEY || lower.includes('not configured')) {
    return {
      status: 500,
      message: 'Server Gemini API key is not configured. Add GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (rawStatus === 403 || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    return {
      status: 403,
      message: 'Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (rawStatus === 429 || lower.includes('resource_exhausted')) {
    return {
      status: 429,
      message: 'Gemini API quota or rate limit reached. Please wait a moment and try again.',
    };
  }
  if (rawStatus === 404 || lower.includes('not_found')) {
    return {
      status: 404,
      message: 'Requested Gemini model could not be found.',
    };
  }
  if (typeof rawStatus === 'number' && rawStatus >= 400 && rawStatus < 600) {
    return { status: rawStatus, message: rawMessage };
  }
  return { status: 500, message: rawMessage };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  // Daily Market Pulse endpoint (Dashboard)
  app.post('/api/gemini/daily-pulse', async (_req: Request, res: Response) => {
    try {
      const ai = getAiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_TEXT,
          contents:
            "Generate a 'Daily Career Mission' and one sentence of 'Market Intel' for a high-achieving professional. The mission should be actionable advice for job searching. Return JSON with mission, intel, and score (integer between 75 and 99).",
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                mission: { type: Type.STRING },
                intel: { type: Type.STRING },
                score: { type: Type.NUMBER },
              },
              required: ['mission', 'intel', 'score'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (error) {
      const formatted = formatApiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // AI Interview Lab endpoint (Dashboard)
  app.post('/api/gemini/interview-lab', async (req: Request, res: Response) => {
    try {
      const { companyName, jobTitle, history, message } = req.body ?? {};
      if (typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'A message response is required.' });
        return;
      }

      const safeHistory = Array.isArray(history)
        ? history
            .filter(
              (item): item is { role: string; text: string } =>
                Boolean(item) && typeof item.text === 'string' && typeof item.role === 'string'
            )
            .map((item) => ({
              role: item.role === 'ai' ? 'model' : 'user',
              parts: [{ text: item.text }],
            }))
        : [];

      const safeCompany = typeof companyName === 'string' && companyName.trim() ? companyName.trim() : 'Target Company';
      const safeRole = typeof jobTitle === 'string' && jobTitle.trim() ? jobTitle.trim() : 'Executive Role';

      const ai = getAiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_TEXT,
          contents: [...safeHistory, { role: 'user', parts: [{ text: message.trim() }] }],
          config: {
            systemInstruction: `You are a tough, forensic recruiter for ${safeCompany}. Your goal is to interview the user for a ${safeRole} role. Be critical but professional. Challenge their answers. Ask follow up questions.`,
          },
        })
      );

      res.json({ text: response.text ?? 'Connection lost. Please re-state.' });
    } catch (error) {
      const formatted = formatApiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Forensic ATS Resume Scanner endpoint (ATSScanner)
  app.post('/api/gemini/ats-scan', async (req: Request, res: Response) => {
    try {
      const { fileData, mimeType } = req.body ?? {};
      if (typeof fileData !== 'string' || !fileData.trim() || typeof mimeType !== 'string' || !mimeType.trim()) {
        res.status(400).json({ error: 'Valid fileData and mimeType are required for scanning.' });
        return;
      }

      const prompt = `Analyze this resume with BRUTAL HONESTY from the perspective of a high-end executive recruiter and a modern ATS system.
Check every corner: formatting, keyword density, impact of bullet points, quantitative achievements, and overall professional authority.

Provide a detailed breakdown in JSON format including:
- score (0-100)
- matchRate (0-100 - percentage)
- missingKeywords (array of strings)
- formattingIssues (array of strings)
- contentCritique (array of strings - specific, honest feedback on bullet points or sections)
- recommendation (string - the single most important strategic change)
- impactScore (0-100 - how well achievements are quantified)
- authorityScore (0-100 - how much leadership/expertise is conveyed)`;

      const ai = getAiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_TEXT,
          contents: [
            {
              parts: [
                { inlineData: { data: fileData, mimeType } },
                { text: prompt },
              ],
            },
          ],
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.NUMBER },
                matchRate: { type: Type.NUMBER },
                missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                formattingIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
                contentCritique: { type: Type.ARRAY, items: { type: Type.STRING } },
                recommendation: { type: Type.STRING },
                impactScore: { type: Type.NUMBER },
                authorityScore: { type: Type.NUMBER },
              },
              required: [
                'score',
                'matchRate',
                'missingKeywords',
                'formattingIssues',
                'contentCritique',
                'recommendation',
                'impactScore',
                'authorityScore',
              ],
            },
          },
        })
      );

      const result = JSON.parse((response.text ?? '{}').trim());
      res.json(result);
    } catch (error) {
      const formatted = formatApiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Sasha AI Career Strategist Chat endpoint (AIAssistant)
  app.post('/api/gemini/assistant', async (req: Request, res: Response) => {
    try {
      const { history, message } = req.body ?? {};
      if (typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'A message is required.' });
        return;
      }

      const safeHistory = Array.isArray(history)
        ? history
            .filter(
              (item): item is { role: string; text: string } =>
                Boolean(item) && typeof item.text === 'string' && typeof item.role === 'string'
            )
            .map((item) => ({
              role: item.role === 'model' ? 'model' : 'user',
              parts: [{ text: item.text }],
            }))
        : [];

      const ai = getAiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_TEXT,
          contents: [...safeHistory, { role: 'user', parts: [{ text: message.trim() }] }],
          config: {
            systemInstruction: `You are Hireable Co.'s Senior AI Career Strategist, inspired by elite forensic intelligence.

CORE KNOWLEDGE BASE:
- BRAND: Hireable Co., led by Founding Architect Isaac Ademola.
- VISION: Executive Career Architecture & Placement. Branding is the bridge between identity and capital.
- SERVICE 1 (ATS Resumes): Forensic keyword mapping. Tiers: Kickstart ($99), Professional Pivot ($189), Executive Authority ($349).
- SERVICE 2 (VIP Reverse Recruiting): "Done-for-you" job search. Sourcing hidden roles.
- PHILOSOPHY: We engineer "Business Cases" that justify high salaries.

COMMUNICATION PROTOCOL:
1. Answer with forensic depth.
2. Use Markdown: Use **double asterisks** for emphasis and ### for section headers.
3. Ensure text is structured with clear paragraphs for readability.
4. If the user asks about human support, Isaac, or pricing, offer the handover briefing.`,
          },
        })
      );

      res.json({
        text:
          response.text ??
          "I apologize, the encrypted connection was interrupted. Let's restart the briefing.",
      });
    } catch (error) {
      const formatted = formatApiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'mathesis-lms' });
  });

  app.post('/api/tutor/ask', async (req, res) => {
    const { question, courseTitle, lessonTitle, lessonSummary } = req.body ?? {};

    if (typeof question !== 'string' || question.trim().length < 3) {
      return res.status(400).json({
        error: 'Masukkan pertanyaan yang spesifik, minimal 3 karakter.',
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          'GEMINI_API_KEY belum diatur. Asisten tetap menjawab memakai materi kelas (mode luring).',
      });
    }

    try {
      const contextBlock = [
        courseTitle ? `Kelas: ${courseTitle}` : null,
        lessonTitle ? `Sesi saat ini: ${lessonTitle}` : null,
        lessonSummary ? `Ringkasan sesi: ${lessonSummary}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      const prompt = [
        contextBlock ? `Konteks Materi:\n${contextBlock}\n` : '',
        `Pertanyaan Peserta:\n${question.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');

      const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const supportsThinkingLevel = /gemini-3/.test(model);
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          ...(supportsThinkingLevel
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH } }
            : {}),
          systemInstruction:
            'Kamu adalah Asisten Belajar Mathesis untuk kelas IT, Fisika, Kimia, dan Matematika. Jawab dalam Bahasa Indonesia yang jelas, bertahap, dan akurat. Jaga paragraf ringkas, turunkan langkah dengan rapi, dan beri dua pertanyaan lanjutan yang konkret.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'A crisp 1-2 sentence thesis answering the core question.',
              },
              derivationSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 5 clear sequential reasoning or proof steps.',
              },
              keyTakeaway: {
                type: Type.STRING,
                description: 'A concise memorable rule or principle.',
              },
              followUpPrompts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 suggested follow-up questions for deeper study.',
              },
            },
            required: ['summary', 'derivationSteps', 'keyTakeaway', 'followUpPrompts'],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      return res.json({ answer: parsed });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete deep reasoning query.';
      const status =
        message.includes('PERMISSION_DENIED') || message.includes('403')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  app.use(
    '/images',
    express.static(path.resolve(__dirname, 'public/images'))
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mathesis server listening on http://localhost:${PORT}`);
  });
}

startServer();

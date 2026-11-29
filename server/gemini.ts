import type { GoogleGenAI } from '@google/genai';

export type GenerateParams = Omit<Parameters<GoogleGenAI['models']['generateContent']>[0], 'model'>;
export type GenerateResult = Awaited<ReturnType<GoogleGenAI['models']['generateContent']>>;
type GeminiClient = { models: Pick<GoogleGenAI['models'], 'generateContent'> };

/**
 * Tries each model in order (e.g. primary, then a lighter fallback) and returns the first success.
 * Empty and duplicate model names are skipped; the last error is rethrown if every model fails.
 */
export async function generateWithFallback(
  client: GeminiClient,
  params: GenerateParams,
  candidateModels: string[]
): Promise<{ response: GenerateResult; model: string }> {
  const models = candidateModels.filter((model, index, list) => model && list.indexOf(model) === index);
  if (models.length === 0) throw new Error('No Gemini model is configured.');

  let lastError: unknown;
  for (const [index, model] of models.entries()) {
    try {
      return { response: await client.models.generateContent({ ...params, model }), model };
    } catch (error) {
      lastError = error;
      if (index < models.length - 1) {
        console.warn(`Gemini model ${model} failed; trying ${models[index + 1]}:`, error instanceof Error ? error.message : error);
      }
    }
  }
  throw lastError;
}

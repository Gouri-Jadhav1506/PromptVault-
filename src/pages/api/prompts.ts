import type { APIRoute } from 'astro';
import { db } from '../../lib/db.ts';

export const GET: APIRoute = async ({ url }) => {
  const category = url.searchParams.get('category');
  const model = url.searchParams.get('model');
  const idOrSlug = url.searchParams.get('id');

  if (idOrSlug) {
    const prompt = db.getPromptByIdOrSlug(idOrSlug);
    if (!prompt) return new Response(JSON.stringify({ error: 'Prompt not found' }), { status: 404 });
    return new Response(JSON.stringify(prompt), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  let prompts = db.getAllPrompts();
  if (category) prompts = prompts.filter(p => p.category === category);
  if (model) prompts = prompts.filter(p => p.model === model);

  return new Response(JSON.stringify(prompts), { status: 200, headers: { 'Content-Type': 'application/json' } });
};

import type { APIRoute } from 'astro';
import { db } from '../../lib/db.ts';

export const GET: APIRoute = async ({ url }) => {
  const promptId = url.searchParams.get('promptId');
  if (!promptId) return new Response(JSON.stringify({ error: 'promptId required' }), { status: 400 });
  const comments = db.getComments(promptId);
  return new Response(JSON.stringify(comments), { status: 200, headers: { 'Content-Type': 'application/json' } });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { promptId, userName, content, rating } = body;
    if (!promptId || !content) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
    }
    const newComment = db.addComment(promptId, userName || 'Anonymous Creator', content, rating || 5);
    return new Response(JSON.stringify(newComment), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid payload' }), { status: 400 });
  }
};

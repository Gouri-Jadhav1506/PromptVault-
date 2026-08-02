import type { APIRoute } from 'astro';
import { db } from '../../lib/db.ts';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { title, description, content, model, category, tags, author } = body;

    if (!title || !content) {
      return new Response(JSON.stringify({ error: 'Title and Content are required' }), { status: 400 });
    }

    const submission = db.addSubmission({
      title,
      description: description || '',
      content,
      model: model || 'chatgpt',
      category: category || 'viral-images',
      tags: Array.isArray(tags) ? tags : [],
      author: author || 'Community Contributor'
    });

    return new Response(JSON.stringify(submission), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to process submission' }), { status: 400 });
  }
};

export const GET: APIRoute = async () => {
  const submissions = db.getSubmissions();
  return new Response(JSON.stringify(submissions), { status: 200, headers: { 'Content-Type': 'application/json' } });
};

import type { APIRoute } from 'astro';
import { db } from '../../../lib/db.ts';

export const GET: APIRoute = async () => {
  const submissions = db.getSubmissions();
  return new Response(JSON.stringify(submissions), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { id, action } = body; // action can be 'approved' or 'rejected'

    if (!id || !action) {
      return new Response(JSON.stringify({ error: 'Submission ID and action are required' }), { status: 400 });
    }

    if (action === 'approved') {
      db.approveSubmission(id);
    } else if (action === 'rejected') {
      db.rejectSubmission(id);
    } else {
      return new Response(JSON.stringify({ error: 'Invalid action' }), { status: 400 });
    }

    return new Response(JSON.stringify({ success: true, id, status: action }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to update submission' }), { status: 500 });
  }
};

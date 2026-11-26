/**
 * Optional Cloudflare Worker relay for on-site contact form -> GitHub Actions repository_dispatch.
 * Deploy this as a Cloudflare Worker with secrets:
 * - GITHUB_TOKEN (Fine-grained PAT with Actions: Read & Write on AMLAACH/personal-site)
 * - ALLOWED_ORIGIN (e.g. https://amlaach.github.io)
 * Then set the Worker URL in index.html on <form id="contact-form" data-endpoint="https://...">
 */
export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://amlaach.github.io';
    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: corsHeaders });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const name = String(data.name || '').trim().slice(0, 120);
    const subject = String(data.subject || '').trim().slice(0, 160);
    const message = String(data.message || '').trim().slice(0, 4000);

    if (!subject || !message) {
      return new Response(JSON.stringify({ error: 'Subject and message are required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const ghRes = await fetch('https://api.github.com/repos/AMLAACH/personal-site/dispatches', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'amlaach-contact-relay',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event_type: 'contact-inquiry',
        client_payload: { name, subject, message }
      })
    });

    if (!ghRes.ok) {
      return new Response(JSON.stringify({ error: 'GitHub dispatch failed' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 202,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
};

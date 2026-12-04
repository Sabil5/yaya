// YaYa — relais Cloudflare (licence MIT) — version 1.2
// 1) /proxy : transmet les requêtes de YaYa aux fournisseurs qui bloquent les navigateurs
//    (GitHub Models, SambaNova, NVIDIA). Ta clé passe par le relais mais n'y est jamais stockée.
// 2) /sync  : garde une copie de tes conversations pour synchroniser PC et iPhone.
//    Protégé par ton code de synchro (secret SYNC_TOKEN) et stocké dans ton KV (liaison SYNC).
// 3) /ai    : utilise Cloudflare Workers AI (liaison AI) sans clé, protégé par le même code.

// Seule ta page YaYa peut utiliser le relais. Change cette adresse si ton lien change.
const ALLOWED_ORIGINS = ['https://sabil5.github.io'];

// Seuls ces fournisseurs peuvent être joints par le relais.
const ALLOWED_HOSTS = [
  'models.github.ai', 'api.sambanova.ai', 'integrate.api.nvidia.com',
  'api.groq.com', 'generativelanguage.googleapis.com', 'openrouter.ai',
  'api.cohere.ai', 'api.cerebras.ai', 'api.mistral.ai', 'router.huggingface.co',
  'api.z.ai', 'gen.pollinations.ai'
];

// Modèles Workers AI proposés dans YaYa (tu peux en utiliser d'autres du catalogue Cloudflare).
const AI_MODELS = [
  '@cf/meta/llama-3.1-8b-instruct',
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/mistral/mistral-7b-instruct-v0.1',
  '@cf/qwen/qwen1.5-14b-chat-awq'
];

const MAX_SYNC_BYTES = 20 * 1024 * 1024; // le KV accepte jusqu'à 25 Mo par valeur

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Target, X-Sync-Token',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' }
  });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const h = allowed ? cors(origin) : {};

    // Page de contrôle : ouvre l'adresse du relais dans un navigateur pour vérifier qu'il tourne.
    if (url.pathname === '/' && req.method === 'GET') {
      return json({
        ok: true,
        app: 'Relais YaYa',
        synchro: Boolean(env.SYNC && env.SYNC_TOKEN),
        workersAI: Boolean(env.AI)
      }, 200, h);
    }

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: allowed ? 204 : 403, headers: h });
    }
    if (!allowed) return json({ error: 'Origine refusée' }, 403, h);

    // ---------- Relais vers les fournisseurs ----------
    if (url.pathname === '/proxy') {
      let target;
      try { target = new URL(req.headers.get('X-Target') || ''); }
      catch (e) { return json({ error: 'Adresse cible invalide' }, 400, h); }
      if (target.protocol !== 'https:' || !ALLOWED_HOSTS.includes(target.hostname)) {
        return json({ error: 'Fournisseur non autorisé : ' + target.hostname }, 403, h);
      }
      const fwd = new Headers();
      const auth = req.headers.get('Authorization');
      if (auth) fwd.set('Authorization', auth);
      fwd.set('Content-Type', 'application/json');
      fwd.set('Accept', req.headers.get('Accept') || '*/*');
      // Certains fournisseurs (dont GitHub) refusent les requêtes sans identifiant de programme.
      fwd.set('User-Agent', 'YaYa-relais/1.1 (+https://github.com/Sabil5/yaya)');

      let upstream;
      try {
        upstream = await fetch(target.toString(), {
          method: req.method === 'GET' ? 'GET' : 'POST',
          headers: fwd,
          body: req.method === 'GET' ? undefined : req.body
        });
      } catch (e) {
        return json({ error: 'Fournisseur injoignable : ' + e.message }, 502, h);
      }
      const out = new Headers(h);
      out.set('Content-Type', upstream.headers.get('Content-Type') || 'application/json');
      return new Response(upstream.body, { status: upstream.status, headers: out });
    }

    // ---------- Cloudflare Workers AI ----------
    if (url.pathname.startsWith('/ai/')) {
      if (!env.SYNC_TOKEN || req.headers.get('X-Sync-Token') !== env.SYNC_TOKEN) {
        return json({ error: 'Code de synchro incorrect ou absent' }, 401, h);
      }
      if (url.pathname === '/ai/models') {
        return json({ data: AI_MODELS.map(id => ({ id })) }, 200, h);
      }
      if (url.pathname === '/ai/chat/completions' && req.method === 'POST') {
        if (!env.AI) return json({ error: 'Liaison Workers AI manquante (nom de variable : AI)' }, 501, h);
        let body;
        try { body = await req.json(); } catch (e) { return json({ error: 'Requête invalide' }, 400, h); }
        const model = body.model || AI_MODELS[0];
        try {
          const r = await env.AI.run(model, { messages: body.messages || [], max_tokens: 2048 });
          const text = typeof r === 'string' ? r
            : (r && (r.response ?? r.choices?.[0]?.message?.content)) || '';
          return json({
            object: 'chat.completion', model,
            choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }]
          }, 200, h);
        } catch (e) {
          return json({ error: 'Workers AI : ' + e.message }, 502, h);
        }
      }
      return json({ error: 'Introuvable' }, 404, h);
    }

    // ---------- Synchronisation ----------
    if (url.pathname === '/sync') {
      if (!env.SYNC || !env.SYNC_TOKEN) {
        return json({ error: 'Synchro non configurée sur le relais (KV ou secret manquant)' }, 501, h);
      }
      if (req.headers.get('X-Sync-Token') !== env.SYNC_TOKEN) {
        return json({ error: 'Code de synchro incorrect' }, 401, h);
      }
      if (req.method === 'GET') {
        const data = await env.SYNC.get('data');
        return new Response(data || 'null', {
          headers: { ...h, 'Content-Type': 'application/json; charset=utf-8' }
        });
      }
      if (req.method === 'PUT') {
        const body = await req.text();
        if (body.length > MAX_SYNC_BYTES) return json({ error: 'Données trop volumineuses' }, 413, h);
        try { JSON.parse(body); } catch (e) { return json({ error: 'Données invalides' }, 400, h); }
        await env.SYNC.put('data', body);
        return json({ ok: true }, 200, h);
      }
      return json({ error: 'Méthode non autorisée' }, 405, h);
    }

    return json({ error: 'Introuvable' }, 404, h);
  }
};

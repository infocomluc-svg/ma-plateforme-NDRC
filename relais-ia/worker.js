// ═══════════════════════════════════════════════════════════════
// RELAIS CLOUDFLARE WORKER — Simulations BTS NDRC
// Reçoit les requêtes des pages de la plateforme, ajoute la clé API
// (stockée en secret, jamais visible) et relaie vers Anthropic.
// ═══════════════════════════════════════════════════════════════

// 1. Seuls ces sites ont le droit d'utiliser le relais
const ALLOWED_ORIGINS = [
  "https://infocomluc-svg.github.io",              // plateforme GitHub Pages
  "https://chatbot-btsndrc-client.neocities.org",  // ancienne version Neocities
];

// 2. Modèles imposés côté serveur
//    - dialogue   : rapide et économique, pour jouer le client et le conseiller modèle
//    - evaluation : plus fin, pour le bilan (un seul appel par simulation)
const MODELS = {
  dialogue: "claude-haiku-4-5-20251001",
  evaluation: "claude-sonnet-5-5",
};

// 3. Plafonds de longueur de réponse
const MAX_TOKENS = { dialogue: 500, evaluation: 4000 };

// 4. Plafond quotidien, pour éviter l'explosion de la consommation.
//    Une réplique compte 1 point, un bilan ou une correction 5 points.
//    Une simulation complète représente environ 20 à 25 points.
//    Actif seulement si une base D1 est reliée au relais sous le nom DB (voir LISEZ-MOI.md).
const PLAFOND_JOUR = 2500;
const POINTS = { dialogue: 1, evaluation: 5 };

// 5. Taille maximale d'une demande, en caractères
const TAILLE_MAX = 80000;

// Compare deux textes sans révéler, par le temps de réponse, combien de caractères sont justes
async function memeTexte(a, b) {
  const h = async (t) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
  const [x, y] = await Promise.all([h(a), h(b)]);
  return x.reduce((d, v, i) => d | (v ^ y[i]), 0) === 0;
}

// Ajoute les points du jour ; renvoie false si le plafond est dépassé
async function sousPlafond(env, points) {
  if (!env.DB) return true;
  const jour = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
  const ajouter = () => env.DB.prepare(
    "INSERT INTO compteur (jour, n) VALUES (?1, ?2) ON CONFLICT (jour) DO UPDATE SET n = n + ?2 RETURNING n",
  ).bind(jour, points).first();
  try {
    let l;
    try { l = await ajouter(); } catch {
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS compteur (jour TEXT PRIMARY KEY, n INTEGER NOT NULL)").run();
      l = await ajouter();
    }
    return l.n <= PLAFOND_JOUR;
  } catch (e) {
    console.error("Compteur indisponible :", e); // le cours continue : la limite de dépense Anthropic reste active
    return true;
  }
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (!ALLOWED_ORIGINS.includes(origin)) {
      return new Response("Origine non autorisée", { status: 403 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== "POST") {
      return json({ error: { message: "Méthode non autorisée" } }, 405, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: { message: "Requête illisible" } }, 400, origin);
    }

    // Code d'accès : rangé dans le secret CODE_ACCES de Cloudflare, jamais dans ce fichier
    if (!env.CODE_ACCES) {
      return json({ error: { type: "reglage", message: "Le code d'accès n'est pas réglé dans le relais. Prévenez votre professeur." } }, 503, origin);
    }
    if (!(await memeTexte(String(body?.code ?? "").trim(), String(env.CODE_ACCES).trim()))) {
      return json({ error: { type: "code_acces", message: "Le code d'accès à l'IA est nécessaire. Rechargez la page si rien ne vous le demande." } }, 401, origin);
    }
    if (typeof body.system !== "string" || !Array.isArray(body.messages) || JSON.stringify(body).length > TAILLE_MAX) {
      return json({ error: { message: "La demande est incomplète ou trop longue." } }, 400, origin);
    }

    const purpose = body.purpose === "evaluation" ? "evaluation" : "dialogue";
    if (!(await sousPlafond(env, POINTS[purpose]))) {
      return json({ error: { type: "plafond", message: "Le nombre maximum de demandes à l'IA est atteint pour aujourd'hui. Réessayez demain." } }, 429, origin);
    }
    const payload = {
      model: MODELS[purpose],
      max_tokens: Math.min(Number(body.max_tokens) || 400, MAX_TOKENS[purpose]),
      system: body.system,
      messages: body.messages,
    };

    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY, // secret défini dans Cloudflare
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(payload),
    });

    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
    });
  },
};

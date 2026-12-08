// Netlify Function: leest en bewaart de ingevulde namen en aangepaste lezingen.
// Opslag: Netlify Blobs (ingebouwd, geen database nodig).
import { getStore } from "@netlify/blobs";

const VELDEN = ["voorganger", "pianist", "ot", "nt", "zing"];
const MAX = 120; // maximale lengte per veld
const DATUM = /^2027-\d{2}-\d{2}$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export default async (req) => {
  const store = getStore({ name: "avondgebeden", consistency: "strong" });
  const huidig = (await store.get("rooster-2027", { type: "json" })) || {};

  // Optionele toegangscode: stel EDIT_CODE in bij Site configuration > Environment variables.
  const code = process.env.EDIT_CODE || (typeof Netlify !== "undefined" ? Netlify.env.get("EDIT_CODE") : "");

  if (req.method === "GET") return json({ data: huidig, codeNodig: Boolean(code) });
  if (req.method !== "POST") return json({ fout: "Niet toegestaan." }, 405);

  let body;
  try { body = await req.json(); } catch { return json({ fout: "Ongeldig verzoek." }, 400); }

  if (code && String(body?.code || "") !== code) {
    return json({ fout: "De toegangscode klopt niet." }, 403);
  }

  // Alleen de code controleren (voordat het bewerken begint)
  if (body?.controle) return json({ ok: true });

  const wijzigingen = body?.wijzigingen;
  if (!wijzigingen || typeof wijzigingen !== "object") return json({ fout: "Geen wijzigingen ontvangen." }, 400);

  const nu = new Date().toISOString();
  for (const [id, velden] of Object.entries(wijzigingen)) {
    if (!DATUM.test(id) || !velden || typeof velden !== "object") continue;
    const rij = { ...(huidig[id] || {}) };
    for (const f of VELDEN) {
      if (typeof velden[f] === "string") rij[f] = velden[f].trim().slice(0, MAX);
    }
    rij.bijgewerkt = nu;
    huidig[id] = rij;
  }

  await store.setJSON("rooster-2027", huidig);
  return json({ ok: true, data: huidig });
};

export const config = { path: "/api/rooster" };

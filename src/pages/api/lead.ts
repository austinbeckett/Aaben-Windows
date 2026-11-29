import type { APIRoute } from "astro";
import { handleLead } from "@beckettsystems/leads/server";
import { leadsConfig } from "../../data/leads.config";

export const prerender = false;

// beckett-leads reads secrets from process.env. Astro exposes .env values on
// import.meta.env in dev, so copy any that are missing across.
const ENV_KEYS = [
  "RESEND_API_KEY", "LEADS_FROM", "LEADS_BCC", "LEADS_CONFIRM_API_KEY",
  "TURNSTILE_SECRET_KEY", "LEADS_TO_OVERRIDE", "LEADS_TEMPLATE", "LEADS_CONFIRM_TEMPLATE",
] as const;
for (const key of ENV_KEYS) {
  const value = (import.meta.env as Record<string, string | undefined>)[key];
  if (value && !process.env[key]) process.env[key] = value;
}

export const POST: APIRoute = async ({ request, redirect }) => {
  let state;
  try {
    const formData = await request.formData();
    state = await handleLead(formData, leadsConfig);
  } catch (err) {
    console.error("[lead] unexpected failure", err);
    state = { status: "error" as const };
  }

  const wantsJson = request.headers.get("accept")?.includes("application/json");
  if (wantsJson) {
    // Field values are not echoed back: the browser form still holds them.
    const body = state.status === "invalid" ? { status: state.status, errors: state.errors } : { status: state.status };
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }

  // No-JavaScript submissions: send the visitor to a page that explains the result.
  const result = state.status === "success" ? "sent" : state.status === "invalid" ? "invalid" : "error";
  return redirect(`/free-in-home-estimate/?result=${result}#estimate`, 303);
};

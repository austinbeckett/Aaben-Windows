// Client half of the Aaben lead form. Mirrors @beckettsystems/leads' React
// hook (render time, submission id, page path, honeypot, Turnstile, ?concern=)
// without React, and submits to /api/lead in place.

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "address" | "concern" | "message", string>>;
type LeadState =
  | { status: "success" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "error" };

type Turnstile = {
  render: (el: HTMLElement, opts: { sitekey: string; appearance?: string }) => string;
  reset: (id: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile }
}

let turnstileScript: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("turnstile failed to load"));
    document.head.append(s);
  });
  return turnstileScript;
}

function setup(form: HTMLFormElement) {
  if (form.dataset.ready) return;
  form.dataset.ready = "true";

  const q = <T extends Element>(sel: string) => form.querySelector<T>(sel);
  const done = form.nextElementSibling instanceof HTMLElement && form.nextElementSibling.matches("[data-lead-done]")
    ? form.nextElementSibling
    : null;
  const status = q<HTMLElement>("[data-status]")!;
  const submit = q<HTMLButtonElement>("[data-submit]")!;
  const submitLabel = q<HTMLElement>("[data-submit-label]")!;
  const idleLabel = submitLabel.textContent ?? "";

  // Set once per page view: a retry after a validation error must keep the
  // original render time, or a quick resubmit would be treated as a bot.
  q<HTMLInputElement>("[data-rendered-at]")!.value = String(Date.now());
  q<HTMLInputElement>("[data-submission-id]")!.value = crypto.randomUUID();
  q<HTMLInputElement>("[data-page]")!.value = window.location.pathname;

  const concern = new URLSearchParams(window.location.search).get("concern");
  const select = q<HTMLSelectElement>("[data-concern]");
  if (concern && select && [...select.options].some((o) => o.value === concern)) select.value = concern;

  let widgetId: string | null = null;
  const sitekey = form.dataset.turnstile;
  if (sitekey) {
    const slot = q<HTMLElement>("[data-turnstile-slot]")!;
    const start = () =>
      loadTurnstile()
        .then(() => { widgetId ??= window.turnstile!.render(slot, { sitekey, appearance: "interaction-only" }); })
        .catch(() => { /* a blocked widget only skips the confirmation email */ });
    form.addEventListener("focusin", start, { once: true });
  }

  const clearErrors = () => {
    form.querySelectorAll<HTMLElement>("[data-error-for]").forEach((el) => { el.hidden = true; el.textContent = ""; });
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    status.hidden = true;
  };

  const showErrors = (errors: FieldErrors) => {
    let first: HTMLElement | null = null;
    for (const [name, msg] of Object.entries(errors)) {
      const input = form.elements.namedItem(name);
      const slot = q<HTMLElement>(`[data-error-for="${name}"]`);
      if (input instanceof HTMLElement) {
        input.setAttribute("aria-invalid", "true");
        first ??= input;
      }
      if (slot && msg) { slot.textContent = msg; slot.hidden = false; }
      else if (msg) { status.textContent = msg; status.hidden = false; }
    }
    first?.focus();
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();
    submit.disabled = true;
    submitLabel.textContent = "Sending…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const state = (await res.json()) as LeadState;
      if (state.status === "success") {
        form.hidden = true;
        if (done) { done.hidden = false; done.focus(); }
        return;
      }
      if (state.status === "invalid") showErrors(state.errors);
      else {
        status.textContent = "Sorry, that didn't go through. Please try again, or call us at (613) 384-3163.";
        status.hidden = false;
      }
    } catch {
      status.textContent = "We couldn't send that. Check your connection and try again, or call us at (613) 384-3163.";
      status.hidden = false;
    } finally {
      submit.disabled = false;
      submitLabel.textContent = idleLabel;
      // Turnstile tokens are single-use.
      if (widgetId && window.turnstile) window.turnstile.reset(widgetId);
    }
  });
}

export function initLeadForms() {
  document.querySelectorAll<HTMLFormElement>("[data-lead-form]").forEach(setup);
}

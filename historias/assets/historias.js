"use strict";

const config = window.historiasConfig;
const params = new URLSearchParams(location.search);
const preview = ["a", "b"].includes(params.get("vista")) ? params.get("vista") : null;
let visitor = null;

if (!preview) {
  try {
    const key = "historias:visitor:v1";
    visitor = localStorage.getItem(key) || crypto.randomUUID();
    localStorage.setItem(key, visitor);
  } catch {
    // Visitors who decline storage can still read the landing and buy.
  }
}

const bucket = visitor ? parseInt(visitor.slice(0, 2), 16) : 0;
const experiment = config.checkoutMode === "checkout-ab" ? "checkout-v1" : "header-v1";
const variant = preview || (experiment === "header-v1" && bucket % 2 ? "b" : "a");
const source = ["bio", "manychat"].includes(params.get("utm_medium")) ? params.get("utm_medium") : "otro";
const buttons = document.querySelectorAll("[data-checkout]");

if (variant === "b") {
  const accent = document.createElement("em");
  accent.textContent = "videos como los de Tata.";
  document.querySelector("#titular").replaceChildren("Aprende a hacer ", accent);
}

function record(event, provider = null) {
  if (preview || !visitor || !config.telemetryUrl || !config.publicKey) return;
  fetch(config.telemetryUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: config.publicKey
    },
    body: JSON.stringify({
      p_experiment: experiment,
      p_visitor: visitor,
      p_variant: variant,
      p_source: source,
      p_event: event,
      p_provider: provider
    }),
    keepalive: true
  }).catch(() => {});
}

record("view");

function openCheckout(event) {
  const status = document.getElementById(event.currentTarget.getAttribute("aria-describedby"));
  if (preview) {
    status.textContent = "Vista de revisión. El botón no abre un checkout.";
    status.hidden = false;
    return;
  }
  const provider = config.checkoutMode === "checkout-ab" && bucket % 4 >= 2 ? "whop" : "stripe";
  const url = provider === "whop" ? config.whopUrl : config.stripeUrl;
  if (config.checkoutMode === "pending" || !url) {
    record("intent");
    status.textContent = "Estamos preparando el pago del kit. Arriba ya puedes probar el primer ejercicio.";
    status.hidden = false;
    return;
  }
  record("checkout", provider);
  const target = new URL(url);
  if (provider === "stripe" && visitor) target.searchParams.set("client_reference_id", visitor);
  location.assign(target.href);
}

buttons.forEach((button) => button.addEventListener("click", openCheckout));

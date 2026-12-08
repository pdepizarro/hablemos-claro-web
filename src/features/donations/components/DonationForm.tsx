"use client";

import { useState } from "react";
import {
  DONATION_PRESET_AMOUNTS,
  resolveDonationAmount
} from "../types";
import type {
  DonationCheckoutResponse,
  DonationMode,
  DonationPresetAmount
} from "../types";

type FormStatus = "idle" | "loading";

function formatEuro(amount: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
}

export function DonationForm() {
  const [mode, setMode] = useState<DonationMode>("one_time");
  const [presetAmount, setPresetAmount] = useState<DonationPresetAmount | null>(20);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const resolvedAmount = resolveDonationAmount(presetAmount, customAmount);

  function handlePresetChange(amount: DonationPresetAmount) {
    setPresetAmount(amount);
    setCustomAmount("");
    setErrorMessage("");
  }

  function handleCustomChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCustomAmount(e.target.value);
    setPresetAmount(null);
    setErrorMessage("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (resolvedAmount === null) {
      setErrorMessage("Selecciona o escribe una cantidad válida para continuar.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, amount: resolvedAmount })
      });

      const data = await response.json() as DonationCheckoutResponse;

      if (!response.ok || !data.success || !data.checkoutUrl) {
        setStatus("idle");
        setErrorMessage(data.error ?? "No hemos podido iniciar el pago. Inténtalo de nuevo.");
        return;
      }

      window.location.assign(data.checkoutUrl);
    } catch {
      setStatus("idle");
      setErrorMessage("Error de red al iniciar el pago. Comprueba tu conexión e inténtalo de nuevo.");
    }
  }

  return (
    <form aria-label="Formulario de donación" noValidate onSubmit={handleSubmit} className="space-y-6">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-hc-muted sm:mb-3 sm:text-sm sm:tracking-[0.2em]">
          Tipo de donación
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMode("one_time")}
            className={`rounded-hc-lg border px-3 py-3 text-left transition-all duration-300 ease-hc-out active:scale-[0.98] sm:px-4 sm:py-4 ${
              mode === "one_time"
                ? "border-hc-yellow bg-hc-yellow/12 text-hc-yellow shadow-hc-glow"
                : "border-white/15 bg-black/35 text-hc-text hover:-translate-y-0.5 hover:border-hc-yellow/45"
            }`}
            aria-pressed={mode === "one_time"}
          >
            <p className="font-heading text-lg leading-tight sm:text-xl">Donación puntual</p>
            <p className="mt-1 text-xs text-hc-muted sm:text-sm">Pago único</p>
          </button>
          <button
            type="button"
            onClick={() => setMode("monthly")}
            className={`rounded-hc-lg border px-3 py-3 text-left transition-all duration-300 ease-hc-out active:scale-[0.98] sm:px-4 sm:py-4 ${
              mode === "monthly"
                ? "border-hc-yellow bg-hc-yellow/12 text-hc-yellow shadow-hc-glow"
                : "border-white/15 bg-black/35 text-hc-text hover:-translate-y-0.5 hover:border-hc-yellow/45"
            }`}
            aria-pressed={mode === "monthly"}
          >
            <p className="font-heading text-lg leading-tight sm:text-xl">Donación mensual</p>
            <p className="mt-1 text-xs text-hc-muted sm:text-sm">Suscripción recurrente</p>
          </button>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-hc-muted sm:mb-3 sm:text-sm sm:tracking-[0.2em]">
          Cantidad
        </legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {DONATION_PRESET_AMOUNTS.map((amount) => (
            <label
              key={amount}
              className={[
                "flex cursor-pointer items-center justify-center rounded-full border px-3 py-2.5 text-sm font-semibold transition-all duration-300 ease-hc-out active:scale-95 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-hc-yellow sm:px-4 sm:py-3 sm:text-base",
                presetAmount === amount
                  ? "border-hc-yellow bg-hc-yellow text-black shadow-hc-glow"
                  : "border-white/15 bg-white/[0.03] text-hc-text hover:-translate-y-0.5 hover:border-hc-yellow/60"
              ].join(" ")}
            >
              <input
                type="radio"
                name="preset-amount"
                value={amount}
                checked={presetAmount === amount}
                onChange={() => handlePresetChange(amount)}
                className="sr-only"
                aria-label={`${amount} euros`}
              />
              {amount}€
            </label>
          ))}
        </div>

        <div className="mt-3 sm:mt-4">
          <label htmlFor="custom-amount" className="mb-1.5 block text-sm font-semibold text-hc-text sm:mb-2">
            Cantidad personalizada
          </label>
          <div className="flex overflow-hidden rounded-full border border-white/15 bg-black/40 transition-colors duration-300 focus-within:border-hc-yellow focus-within:shadow-hc-glow">
            <span className="flex items-center bg-white/[0.06] pl-5 pr-3 text-sm text-hc-yellow" aria-hidden="true">
              €
            </span>
            <input
              id="custom-amount"
              type="number"
              min="1"
              step="1"
              placeholder="Introduce tu cantidad"
              value={customAmount}
              onChange={handleCustomChange}
              onFocus={() => setPresetAmount(null)}
              aria-label="Importe de donación personalizado en euros"
              className="flex-1 bg-transparent px-3 py-2.5 text-sm text-hc-text placeholder-hc-muted focus:outline-none sm:py-3 sm:text-base"
            />
          </div>
        </div>
      </fieldset>

      {errorMessage && (
        <p className="animate-fade-in rounded-hc-lg border border-hc-red/40 bg-hc-red/15 px-3 py-2.5 text-sm text-red-300 sm:px-4 sm:py-3">
          {errorMessage}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "loading" || resolvedAmount === null}
          className="w-full rounded-full bg-hc-yellow px-5 py-3 text-sm font-bold text-black shadow-hc-glow transition-all duration-300 ease-hc-out hover:-translate-y-0.5 hover:bg-hc-red hover:text-white hover:shadow-hc-glow-red active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:py-4 sm:text-base"
        >
          {status === "loading"
            ? "Conectando con Stripe..."
            : resolvedAmount === null
              ? "Selecciona una cantidad"
              : mode === "monthly"
                ? `Donar ${formatEuro(resolvedAmount)}/mes`
                : `Donar ${formatEuro(resolvedAmount)} ahora`}
        </button>

        <p className="mt-2 text-center text-xs text-hc-muted sm:mt-3 sm:text-sm">
          {mode === "monthly"
            ? "Pago seguro con Stripe. Puedes cancelar la suscripción cuando quieras."
            : "Pago seguro con Stripe. Esta donación es puntual y no se renovará automáticamente."}
        </p>
      </div>
    </form>
  );
}

/**
 * Botón "Añadir tarjeta" para el alumno individual.
 * Llama a /api/billing/activate y redirige a Stripe Checkout.
 */

"use client";

import { useState } from "react";

export default function ActivateButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/billing/activate", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.url) {
        setError(data.error || "No se pudo iniciar el proceso. Prueba en un momento.");
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch (e: any) {
      setError("Error inesperado: " + (e?.message || String(e)));
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy/90 disabled:opacity-60"
      >
        {loading ? "Abriendo Stripe…" : "💳 Añadir tarjeta ahora"}
      </button>
      {error && (
        <p className="mt-2 text-sm text-red-700">{error}</p>
      )}
    </div>
  );
}

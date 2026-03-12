"use client";

import { useState, useMemo } from "react";

interface ScoreBand {
  label: string;
  min: number;
  max: number;
  loss: number;
  color: string;
}

const SCORE_BANDS: ScoreBand[] = [
  { label: "90–100", min: 90, max: 100, loss: 0, color: "#09ffb1ff" },
  { label: "80–89", min: 80, max: 89, loss: 0.05, color: "#a0ff1aff" },
  { label: "70–79", min: 70, max: 79, loss: 0.10, color: "#ff8b06ff" },
  { label: "60–69", min: 60, max: 69, loss: 0.20, color: "#ff6310ff" },
  { label: "50–59", min: 50, max: 59, loss: 0.30, color: "#ff2828ff" },
  { label: "< 50", min: 0, max: 49, loss: 0.40, color: "#991b1b" },
];

function getLossByScore(score: number): number {
  const band = SCORE_BANDS.find((b) => score >= b.min && score <= b.max);
  return band?.loss ?? 0.4;
}

function getBandByScore(score: number): ScoreBand {
  return SCORE_BANDS.find((b) => score >= b.min && score <= b.max) ?? SCORE_BANDS[5];
}

function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function hexToRgb(hex: string) {
  const cleanHex = hex.replace("#", "");
  const normalized =
    cleanHex.length === 3
      ? cleanHex
          .split("")
          .map((c) => c + c)
          .join("")
      : cleanHex;

  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);

  return { r, g, b };
}

function toLinear(channel: number) {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(bgHex: string, textHex: string) {
  const bg = relativeLuminance(bgHex);
  const text = relativeLuminance(textHex);
  const lighter = Math.max(bg, text);
  const darker = Math.min(bg, text);
  return (lighter + 0.05) / (darker + 0.05);
}

function getReadableTextColor(bgHex: string) {
  const white = "#ffffff";
  const dark = "#0f172a";
  const whiteContrast = contrastRatio(bgHex, white);
  const darkContrast = contrastRatio(bgHex, dark);

  if (whiteContrast >= darkContrast) {
    return { color: white, ratio: whiteContrast };
  }

  return { color: dark, ratio: darkContrast };
}

export function CalculatorSection() {
  const [traffic, setTraffic] = useState(100000);
  const [conversionRate, setConversionRate] = useState(1.5);
  const [avgTicket, setAvgTicket] = useState(300);
  const [lighthouseScore, setLighthouseScore] = useState(60);

  const results = useMemo(() => {
    const cr = conversionRate / 100;
    const currentRevenue = traffic * cr * avgTicket;
    const lossPercent = getLossByScore(lighthouseScore);
    const potentialCR = cr / (1 - lossPercent);
    const potentialRevenue = traffic * potentialCR * avgTicket;
    const monthlyLoss = potentialRevenue - currentRevenue;
    const annualLoss = monthlyLoss * 12;
    const band = getBandByScore(lighthouseScore);

    return {
      currentRevenue,
      lossPercent,
      potentialCR,
      potentialRevenue,
      monthlyLoss,
      annualLoss,
      band,
    };
  }, [traffic, conversionRate, avgTicket, lighthouseScore]);

  const scoreBandText = getReadableTextColor(results.band.color);

  return (
    <div className="max-w-[997px] mx-auto px-[var(--section-padding-x)]" id="calculator-app-live">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* ── Input Panel ── */}
        <div className="bg-white rounded-[var(--radius-xl)] border border-[color:var(--color-border)] p-8 shadow-[var(--shadow-md)]">
          <h3 className="text-[length:var(--text-xl)] font-bold mb-6">
            Dados do Seu Site
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-[length:var(--text-sm)] font-medium mb-2">
                Tráfego Mensal (visitas)
              </label>
              <input
                type="number"
                value={traffic}
                onChange={(e) => setTraffic(Math.max(0, Number(e.target.value)))}
                className="w-full px-4 py-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] text-[length:var(--text-base)] focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20 outline-none transition-all"
                placeholder="100000"
              />
            </div>

            <div>
              <label className="block text-[length:var(--text-sm)] font-medium mb-2">
                Taxa de Conversão Atual (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={conversionRate}
                onChange={(e) => setConversionRate(Math.max(0, Number(e.target.value)))}
                className="w-full px-4 py-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] text-[length:var(--text-base)] focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20 outline-none transition-all"
                placeholder="1.5"
              />
            </div>

            <div>
              <label className="block text-[length:var(--text-sm)] font-medium mb-2">
                Ticket Médio (R$)
              </label>
              <input
                type="number"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Math.max(0, Number(e.target.value)))}
                className="w-full px-4 py-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] text-[length:var(--text-base)] focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20 outline-none transition-all"
                placeholder="300"
              />
            </div>

            <div>
              <label className="block text-[length:var(--text-sm)] font-medium mb-2">
                Score Lighthouse Performance:{" "}
                <span
                  className="font-bold text-[length:var(--text-lg)]"
                  style={{ color: results.band.color }}
                >
                  {lighthouseScore}
                </span>
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={lighthouseScore}
                onChange={(e) => setLighthouseScore(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #991b1b, #dc2626, #ea580c, #d97706, #65a30d, #059669)`,
                }}
              />
              <div className="flex justify-between text-[length:var(--text-xs)] text-[color:var(--color-foreground-muted)] mt-1">
                <span>10</span>
                <span>50</span>
                <span>70</span>
                <span>90</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Results Panel ── */}
        <div className="space-y-6">
          {/* Score Band Indicator */}
          <div
            className="rounded-[var(--radius-xl)] p-6"
            style={{ backgroundColor: results.band.color, color: scoreBandText.color }}
          >
            <div className="text-[length:var(--text-sm)] opacity-80 mb-1">
              Score Lighthouse
            </div>
            <div className="text-[length:var(--text-4xl)] font-bold">
              {lighthouseScore}
            </div>
            <div className="text-[length:var(--text-lg)] opacity-90">
              Perda estimada de conversão: {(results.lossPercent * 100).toFixed(0)}%
            </div>
            <div className="text-[length:var(--text-xs)] opacity-80 mt-2">
              Contraste calculado: {scoreBandText.ratio.toFixed(2)}:1
            </div>
          </div>

          {/* Revenue Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-[var(--radius-lg)] border border-[color:var(--color-border)] p-5">
              <div className="text-[length:var(--text-xs)] text-[color:var(--color-foreground-muted)] mb-1 uppercase tracking-wider">
                Receita Atual / mês
              </div>
              <div className="text-[length:var(--text-2xl)] font-bold">
                {formatBRL(results.currentRevenue)}
              </div>
            </div>
            <div className="bg-white rounded-[var(--radius-lg)] border border-[color:var(--color-border)] p-5">
              <div className="text-[length:var(--text-xs)] text-[color:var(--color-foreground-muted)] mb-1 uppercase tracking-wider">
                Receita Potencial / mês
              </div>
              <div className="text-[length:var(--text-2xl)] font-bold text-[color:var(--color-btn-success)]">
                {formatBRL(results.potentialRevenue)}
              </div>
            </div>
          </div>

          {/* Loss Highlight */}
          <div className="bg-[color:var(--color-btn-highlight)]/5 border-2 border-[color:var(--color-btn-highlight)] rounded-[var(--radius-xl)] p-6">
            <div className="text-[length:var(--text-sm)] text-[color:var(--color-btn-highlight)] font-semibold mb-2 uppercase tracking-wider">
              Você está deixando na mesa
            </div>
            <div className="text-[length:var(--text-3xl)] font-bold text-[color:var(--color-btn-highlight)]">
              {formatBRL(results.monthlyLoss)}
              <span className="text-[length:var(--text-base)] font-normal opacity-70"> / mês</span>
            </div>
            <div className="text-[length:var(--text-2xl)] font-bold text-[color:var(--color-btn-highlight)] mt-2">
              {formatBRL(results.annualLoss)}
              <span className="text-[length:var(--text-base)] font-normal opacity-70"> / ano</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Score Reference Table ── */}
      <div className="mt-12 bg-white rounded-[var(--radius-xl)] border border-[color:var(--color-border)] p-8 shadow-[var(--shadow-sm)]">
        <h3 className="text-[length:var(--text-xl)] font-bold mb-6 text-center">
          Tabela de Referência — Score vs Perda de Conversão
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[length:var(--text-sm)]">
            <thead>
              <tr className="border-b border-[color:var(--color-border)]">
                <th className="text-left py-3 px-4 font-semibold">Score Lighthouse</th>
                <th className="text-left py-3 px-4 font-semibold">Perda Estimada</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {SCORE_BANDS.map((band) => (
                (() => {
                  const badgeText = getReadableTextColor(band.color);
                  return (
                <tr
                  key={band.label}
                  className={`border-b border-[color:var(--color-border)] ${
                    lighthouseScore >= band.min && lighthouseScore <= band.max
                      ? "bg-[color:var(--color-primary)]/5 font-semibold"
                      : ""
                  }`}
                >
                  <td className="py-3 px-4">{band.label}</td>
                  <td className="py-3 px-4" style={{ color: band.color }}>
                    {(band.loss * 100).toFixed(0)}%
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className="inline-block px-3 py-1 rounded-md text-[length:var(--text-xs)]"
                      style={{ backgroundColor: band.color , color: badgeText.color }}
                    >
                      {band.loss === 0
                        ? "Otimizado"
                        : band.loss <= 0.1
                          ? "Bom"
                          : band.loss <= 0.2
                            ? "Atenção"
                            : "Crítico"}
                    </span>
                  </td>
                </tr>
                  );
                })()
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

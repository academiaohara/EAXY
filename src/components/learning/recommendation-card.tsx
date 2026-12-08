"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatRecommendationDetails } from "@/lib/recommendations/format-details";
import type { Recommendation, RecommendationAction } from "@/lib/recommendations/types";

type RecommendationCardProps = {
  recommendation: Recommendation;
  actionHref?: string | null;
};

function actionLabel(action: RecommendationAction): string {
  switch (action) {
    case "recover":
      return "Recuperación";
    case "reinforce":
      return "Refuerzo";
    case "advance":
      return "Avance";
    case "rest":
      return "Descanso";
    default:
      return "Práctica";
  }
}

export function RecommendationCard({
  recommendation,
  actionHref: href = null,
}: RecommendationCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const detailRows = formatRecommendationDetails(recommendation.explanation.details);

  return (
    <Card className="relative overflow-hidden rounded-[1.75rem] border-indigo-brand/15 bg-white p-7 shadow-[0_20px_50px_-40px_rgb(88_86_214/0.6)]" data-testid="recommendation-card">
      <span className="absolute inset-y-0 left-0 w-1 bg-brand-gradient" aria-hidden />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="font-brand text-2xl font-medium tracking-tight text-ink">Recomendado para ti</h2>
            <Badge variant="secondary">{actionLabel(recommendation.action)}</Badge>
          </div>
          <p className="text-sm text-ink" data-testid="recommendation-summary">
            {recommendation.explanation.summary}
          </p>
          <button
            type="button"
            className="text-sm font-medium text-indigo-brand underline-offset-4 hover:underline"
            onClick={() => setShowDetails((current) => !current)}
            data-testid="recommendation-why-toggle"
          >
            {showDetails ? "Ocultar detalles" : "¿Por qué me recomiendas esto?"}
          </button>
          {showDetails ? (
            <dl
              className="rounded-md bg-paper-raised p-3 text-sm"
              data-testid="recommendation-details"
            >
              {detailRows.map((row) => (
                <div key={row.label} className="flex flex-wrap gap-x-2 py-1">
                  <dt className="text-muted-foreground">{row.label}:</dt>
                  <dd className="font-medium text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {href ? (
          <Button
            variant="brand"
            className="rounded-full px-5"
            nativeButton={false}
            render={<Link href={href} data-testid="recommendation-cta" />}
          >
            Empezar
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

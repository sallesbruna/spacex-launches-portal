"use client";

import Link from "next/link";

type LaunchCardProps = {
  id: string;
  mission_name: string;
  launch_date_utc: string;
  launch_success: boolean | null;
  rocket_name?: string;
  mission_patch_small?: string | null;
};

type LaunchStatus = {
  label: string;
  pillClass: string;
  dotClass: string;
};

function getLaunchStatus(success: boolean | null): LaunchStatus {
  // ✅ SUCESSO
  if (success === true) {
    return {
      label: "Sucesso",
      pillClass:
        "bg-emerald-500/10 text-emerald-200 border border-emerald-400/30 backdrop-blur-sm",
      dotClass: "bg-emerald-400",
    };
  }

  // ✅ FALHA
  if (success === false) {
    return {
      label: "Falhou",
      pillClass:
        "bg-rose-500/10 text-rose-200 border border-rose-400/30 backdrop-blur-sm",
      dotClass: "bg-rose-400",
    };
  }

  // ✅ TBD / desconhecido
  return {
    label: "TBD",
    pillClass:
      "bg-slate-900/80 text-slate-100 border border-slate-700/50 backdrop-blur-sm",
    dotClass: "bg-slate-300/80",
  };
}

function formatLaunchDate(dateString: string): string {
  const date = new Date(dateString);

  // 24/03/2006, 22:30:00 (pt-PT)
  return date.toLocaleString("pt-PT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function LaunchCard({
  id,
  mission_name,
  launch_date_utc,
  launch_success,
  rocket_name,
}: LaunchCardProps) {
  const formattedDate = formatLaunchDate(launch_date_utc);
  const status = getLaunchStatus(launch_success);
  const initial = mission_name?.[0]?.toUpperCase() ?? "?";

  return (
    <article
      aria-label={`Lançamento ${mission_name}`}
      className="mb-4"
    >
      <div className="flex items-center justify-between rounded-[32px] bg-slate-950 px-6 py-4 text-slate-50 shadow-[0_18px_40px_rgba(15,23,42,0.65)]">
        {/* ESQUERDA: avatar + texto */}
        <div className="flex items-center gap-4">
          {/* Avatar circular (sem imagem, só inicial) */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 shadow-inner">
            <span className="text-lg font-semibold text-slate-200">
              {initial}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold md:text-lg">
              {mission_name}
            </h2>
            <p className="text-xs text-slate-300 md:text-sm">
              {formattedDate}
            </p>
            <p className="flex items-center gap-1 text-xs text-slate-300 md:text-sm">
              <span aria-hidden>🚀</span>
              <span>{rocket_name ?? "Foguete desconhecido"}</span>
            </p>
          </div>
        </div>

        {/* DIREITA: status + link */}
        <div className="flex flex-col items-end gap-2 text-xs md:text-sm">
          {/* pill de status */}
          <div
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium md:text-xs ${status.pillClass}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${status.dotClass}`}
              aria-hidden
            />
            <span>{status.label}</span>
          </div>

          {/* link ver detalhes */}
          <Link
            href={`/launches/${id}`}
            className="text-xs font-medium text-slate-300 underline-offset-4 hover:text-slate-100 hover:underline"
          >
            Ver detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useInView } from "react-intersection-observer";

import { LaunchCard } from "./LaunchCard";
import { Skeleton } from "./skeleton";

const PAGE_SIZE = 10;
const GRAPHQL_ENDPOINT = "https://spacex-production.up.railway.app/";

type Launch = {
  id: string;
  mission_name: string;
  launch_date_utc: string;
  launch_success: boolean | null;
  rocket?: { rocket_name?: string | null } | null;
  links?: { mission_patch_small?: string | null } | null;
};

export function InfiniteLaunchList() {
  const { ref, inView } = useInView();

  const [launches, setLaunches] = useState<Launch[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isFetchingRef = useRef(false);

  const fetchLaunches = useCallback(
    async (nextOffset: number) => {
      if (isFetchingRef.current || !hasMore) return;

      isFetchingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        console.log("🔭 A pedir launches, offset:", nextOffset);

        const res = await fetch(GRAPHQL_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `
              query GetLaunches($limit: Int!, $offset: Int!) {
                launchesPast(limit: $limit, offset: $offset) {
                  id
                  mission_name
                  launch_date_utc
                  launch_success
                  rocket {
                    rocket_name
                  }
                  links {
                    mission_patch_small
                  }
                }
              }
            `,
            variables: {
              limit: PAGE_SIZE,
              offset: nextOffset,
            },
          }),
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const json: { data?: { launchesPast?: Launch[] } } = await res.json();
        const newLaunches = json.data?.launchesPast ?? [];

        console.log("✅ Recebidos", newLaunches.length, "launches");

        setLaunches((prev) => [...prev, ...newLaunches]);
        setOffset(nextOffset + PAGE_SIZE);

        if (newLaunches.length < PAGE_SIZE) {
          setHasMore(false);
        }
      } catch (err) {
        console.error("Erro ao carregar lançamentos:", err);
        setError(
          "Não foi possível carregar os lançamentos neste momento. Verifica a tua ligação à internet e tenta novamente."
        );
        setHasMore(false);
      } finally {
        setLoading(false);
        isFetchingRef.current = false;
      }
    },
    [hasMore]
  );

  // primeira carga
  useEffect(() => {
    if (launches.length === 0 && !loading) {
      fetchLaunches(0);
    }
  }, [launches.length, loading, fetchLaunches]);

  // infinite scroll
  useEffect(() => {
    if (inView && !loading && hasMore && !isFetchingRef.current) {
      fetchLaunches(offset);
    }
  }, [inView, loading, hasMore, offset, fetchLaunches]);

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        <p className="font-semibold">Ups, algo correu mal.</p>
        <p className="mt-1">{error}</p>
      </div>
    );
  }

  if (launches.length === 0 && loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (launches.length === 0 && !loading && !error) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600">
        Ainda não existem lançamentos disponíveis para mostrar.
      </div>
    );
  }

  return (
    <>
      <section
        aria-label="Lista de lançamentos SpaceX"
        className="grid gap-4 md:grid-cols-2"
      >
        {launches.map((launch) => (
          <LaunchCard
            key={launch.id}
            id={launch.id}
            mission_name={launch.mission_name}
            launch_date_utc={launch.launch_date_utc}
            launch_success={launch.launch_success}
            rocket_name={launch.rocket?.rocket_name ?? undefined}
            mission_patch_small={launch.links?.mission_patch_small ?? null}
          />
        ))}
      </section>

      <div ref={ref} className="mt-6 flex justify-center">
        {loading && (
          <div className="w-full max-w-sm space-y-2">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}

        {!hasMore && !loading && launches.length > 0 && (
          <p className="text-xs text-slate-500">
            Todos os lançamentos foram carregados.
          </p>
        )}
      </div>
    </>
  );
}

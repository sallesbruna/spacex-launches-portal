"use client";

import { InfiniteLaunchList } from "@/components/ui/InfiniteLaunchList";


export default function LaunchesPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
        {/* HEADER */}
        <header className="mb-10">
          <div className="flex flex-col gap-3">
            <span className="text-small font-semibold text-gray-600 uppercase tracking-[0.16em]">
              SPACEX PORTAL
            </span>
            <h1 className="text-h1 font-extrabold leading-tight text-gray-900">
              Lançamentos SpaceX
            </h1>
            <p className="max-w-xl text-body text-gray-700">
              Consulta informação detalhada sobre missões, foguetes e datas de
              lançamento. Faz scroll para carregar mais lançamentos automaticamente.
            </p>
          </div>
        </header>
        {/* LISTA COM INFINITE SCROLL */}
        <section className="flex-1">
          <InfiniteLaunchList />
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-gray-300 pt-4 text-small text-gray-500">
          <p>
            Dados fornecidos pela API pública da SpaceX. Alguns lançamentos
            podem não ter todas as informações disponíveis.
          </p>
        </footer>
      </div>
    </main>
  );
}

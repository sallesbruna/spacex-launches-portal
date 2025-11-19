// app/page.tsx
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Lançamentos SpaceX
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
          Explore os lançamentos da SpaceX, veja detalhes das missões, foguetes,
          imagens e links para conteúdo extra.
        </p>

        <Button
          asChild
          className="mt-10 rounded-full bg-indigo-600 px-10 py-3 text-base font-semibold text-white shadow-[0_18px_40px_rgba(79,70,229,0.45)] hover:bg-indigo-500"
        >
          <Link href="/launches">Ver lançamentos</Link>
        </Button>
      </div>
    </main>
  );
}

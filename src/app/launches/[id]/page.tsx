
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }> | { id: string };
};

type LaunchDetails = {
  mission_name: string;
  details: string | null;
  rocket: { rocket_name: string | null } | null;
  links: {
    wikipedia: string | null;
    video_link: string | null;
    flickr_images: string[] | null;
  } | null;
};

type LaunchQueryResponse = {
  data?: {
    launch?: LaunchDetails | null;
  };
};

const GRAPHQL_ENDPOINT = "https://spacex-production.up.railway.app/";

const LAUNCH_QUERY = `
  query Launch($id: ID!) {
    launch(id: $id) {
      mission_name
      details
      rocket { rocket_name }
      links {
        wikipedia
        video_link
        flickr_images
      }
    }
  }
`;

// helper para lidar com Promise<{id}>
async function resolveParams(params: PageProps["params"]) {
  return params instanceof Promise ? await params : params;
}

export default async function LaunchDetailPage(props: PageProps) {
  const { id } = await resolveParams(props.params);

  let launch: LaunchDetails | null = null;

  try {
    const res = await fetch(GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: LAUNCH_QUERY,
        variables: { id },
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      return (
        <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
          <div className="mx-auto w-full max-w-4xl space-y-6">
            <a
              href="/launches"
              className="inline-flex text-sm font-medium text-primary hover:text-primary/80 hover:underline"
            >
              ← Voltar aos lançamentos
            </a>

            <h1 className="text-3xl font-bold md:text-4xl">
              Lançamento não encontrado
            </h1>
            <p className="text-sm md:text-base text-slate-300">
              Não foi possível carregar os detalhes deste lançamento.
            </p>
          </div>
        </main>
      );
    }

    const json = (await res.json()) as LaunchQueryResponse;
    launch = json.data?.launch ?? null;
  } catch {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
        <div className="mx-auto w-full max-w-4xl space-y-6">
          <a
            href="/launches"
            className="inline-flex text-sm font-medium text-primary hover:text-primary/80 hover:underline"
          >
            ← Voltar aos lançamentos
          </a>

          <h1 className="text-3xl font-bold md:text-4xl">
            Lançamento não encontrado
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Ocorreu um erro ao comunicar com a API.
          </p>
        </div>
      </main>
    );
  }

  if (!launch) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
        <div className="mx-auto w-full max-w-4xl space-y-6">
          <a
            href="/launches"
            className="inline-flex text-sm font-medium text-primary hover:text-primary/80 hover:underline"
          >
            ← Voltar aos lançamentos
          </a>

          <h1 className="text-3xl font-bold md:text-4xl">
            Lançamento não encontrado
          </h1>
        </div>
      </main>
    );
  }

  const mainImage =
    launch.links?.flickr_images?.[0] ??
    "https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png";

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        {/* link de voltar */}
        <a
          href="/launches"
          className="inline-flex text-sm font-medium text-primary hover:text-primary/80 hover:underline"
        >
          ← Voltar aos lançamentos
        </a>

        {/* header */}
        <header className="space-y-3">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            {launch.mission_name}
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Foguete:{" "}
            <span className="font-medium text-slate-100">
              {launch.rocket?.rocket_name ?? "Informação não disponível"}
            </span>
          </p>
        </header>

        {/* imagem principal */}
        <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/95 backdrop-blur-sm shadow-xl">
          <img
            src={mainImage}
            alt={`Imagem do lançamento ${launch.mission_name}`}
            className="h-72 w-full object-cover md:h-80"
          />
        </section>

        {/* descrição */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold md:text-xl">
            Descrição da missão
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            {launch.details || "Nenhum detalhe disponível."}
          </p>
        </section>

        {/* link externo */}
        {launch.links?.wikipedia && (
          <section className="pt-2">
            <a
              href={launch.links.wikipedia}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-sm font-medium text-primary hover:text-primary/80 hover:underline"
            >
              Ler mais na Wikipedia
            </a>
          </section>
        )}
      </div>
    </main>
  );
}

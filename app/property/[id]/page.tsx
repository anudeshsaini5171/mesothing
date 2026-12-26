
import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties, inr, unit, wa } from "@/lib/data";
import { Lead } from "@/components/Client";

type P = { params: Promise<{ id: string }> };

const find = async (params: P["params"]) => {
  const { id } = await params;
  return (await getProperties()).find(x => x.id === id);
};

export async function generateMetadata({ params }: P) {
  const p = await find(params);
  return p
    ? {
        title: `${p.title} | Highfly Real Estate`,
        description: p.description.slice(0, 155),
        openGraph: { images: p.images.slice(0, 1) }
      }
    : {};
}

export default async function Detail({ params }: P) {
  const p = await find(params);
  if (!p) notFound();

  const { hi, t } = await getT();
  const title = (hi && p.title_hi) || p.title;
  const description = (hi && p.description_hi) || p.description;
  const yt = p.video_url?.match(
    /(?:youtu\.be\/|[?&]v=)([\w-]{11})/
  )?.[1];

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(p.location)}&output=embed`;

  return (
    <main className="wrap rise py-8 sm:py-12 space-y-8">

      {p.is_demo && (
        <p className="bg-gold p-3 font-bold text-ink rounded-lg">
          {t("DEMO listing, not a real offer", "डेमो लिस्टिंग, वास्तविक ऑफ़र नहीं")}
        </p>
      )}

      {/* Heading */}
      <section className="space-y-3">
        <p className="text-gold text-sm tracking-widest font-semibold">
          HIGHFLY REAL ESTATE
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold">
          {title}
        </h1>

        <p className="flex items-center gap-2 opacity-75">
          <span>📍</span> {p.location}
        </p>
      </section>

      {/* Photo Gallery */}
      <section className="space-y-3">
        {p.images.length > 0 ? (
          <>
            <div className="overflow-hidden rounded-2xl border border-gold/30">
              <img
                src={p.images[0]}
                alt={title}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>

            {p.images.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {p.images.slice(1).map((image, i) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${title} photo ${i + 2}`}
                    className="w-full h-36 sm:h-48 object-cover rounded-xl border border-gold/20"
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-gold/30 p-12 text-center">
            <p className="text-5xl mb-3">🏡</p>
            <p className="opacity-70">Property photos coming soon</p>
          </div>
        )}
      </section>

      {/* Property Information */}
      <section className="grid gap-5 lg:grid-cols-3">

        <div className="lg:col-span-2 space-y-6">

          <div className="rounded-2xl border border-gold/30 p-5 sm:p-6">
            <p className="text-sm opacity-70">PROPERTY PRICE / RATE</p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gold mt-2">
              {inr(p.price)}
            </h2>

            <p className="mt-1 opacity-70">
              Per {unit(p.type)}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 border-t border-gold/20 pt-5">
              <div>
                <p className="text-sm opacity-60">Property Type</p>
                <p className="font-semibold capitalize mt-1">{p.type}</p>
              </div>

              <div>
                <p className="text-sm opacity-60">Area</p>
                <p className="font-semibold mt-1">
                  {p.area} {unit(p.type)}
                </p>
              </div>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">Project Overview</h2>
            <p className="leading-8 opacity-85 whitespace-pre-line">
              {description}
            </p>
          </div>

          {/* Additional details */}
          <div className="rounded-2xl border border-gold/30 p-5 space-y-4">
            <h2 className="text-xl font-bold">Property Details</h2>

            <div className="flex justify-between gap-3 border-b border-gold/20 pb-3">
              <span className="opacity-70">Project</span>
              <strong>{title}</strong>
            </div>

            <div className="flex justify-between gap-3 border-b border-gold/20 pb-3">
              <span className="opacity-70">Category</span>
              <strong className="capitalize">{p.type}</strong>
            </div>

            <div className="flex justify-between gap-3 border-b border-gold/20 pb-3">
              <span className="opacity-70">Area</span>
              <strong>{p.area} {unit(p.type)}</strong>
            </div>

            {p.rera && (
              <div className="flex justify-between gap-3">
                <span className="opacity-70">RERA Number</span>
                <strong>{p.rera}</strong>
              </div>
            )}
          </div>

          {/* Video */}
          {yt ? (
            <section className="space-y-3">
              <h2 className="text-2xl font-bold">Project Video</h2>
              <iframe
                title="Property video"
                allowFullScreen
                className="aspect-video w-full rounded-2xl"
                src={`https://www.youtube-nocookie.com/embed/${yt}`}
              />
            </section>
          ) : p.video_url ? (
            <video controls className="w-full rounded-2xl" src={p.video_url} />
          ) : null}

          {/* Map */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Project Location</h2>
            <p className="opacity-70">{p.location}</p>

            <iframe
              title="Property location map"
              loading="lazy"
              className="h-72 w-full rounded-2xl border border-gold/30"
              src={mapUrl}
            />
          </section>
        </div>

        {/* Enquiry Panel */}
        <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">

          <div className="rounded-2xl border border-gold/40 p-5 space-y-4">
            <p className="text-gold text-sm tracking-widest">
              INTERESTED IN THIS PROPERTY?
            </p>

            <h2 className="text-2xl font-bold">
              Book Your Site Visit
            </h2>

            <p className="text-sm opacity-70">
              Connect with our team for pricing, availability and project details.
            </p>

            <a
              className="btn block w-full text-center"
              href={wa(`I am interested in ${p.title} at ${p.location}. Please share details and arrange a site visit.`)}
              target="_blank"
              rel="noreferrer"
            >
              {t("Ask on WhatsApp", "व्हाट्सऐप पर पूछें")}
            </a>

            <div className="border-t border-gold/20 pt-4">
              <h3 className="font-semibold mb-3">Send an Inquiry</h3>
              <Lead hi={hi} property={p.title} />
            </div>
          </div>

          <div className="text-center rounded-2xl border border-gold/20 p-5">
            <p className="text-gold font-semibold">HIGHFLY REAL ESTATE</p>
            <p className="text-sm mt-2 opacity-70">
              Your Wealth Creator Anudesh
            </p>
          </div>

        </aside>
      </section>
    </main>
  );
}

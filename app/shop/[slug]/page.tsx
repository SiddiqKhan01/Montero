import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getSettings } from "@/lib/queries";
import { whatsappLink } from "@/data/site";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getSettings(),
  ]);

  if (!product) notFound();

  const message = `Hello Montero, I'd like to order ${product.name}${
    product.size ? ` (${product.size})` : ""
  } - Rs. ${product.price.toLocaleString("en-PK")}.`;

  return (
    <main className="min-h-screen px-6 pb-28 pt-36">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/shop"
          className="text-xs uppercase tracking-[0.3em] text-ivory/60 hover:text-gold"
        >
          ← Back to shop
        </Link>

        <div className="mt-10 grid items-center gap-14 md:grid-cols-2">
          <div className="flex aspect-square items-center justify-center border border-gold/20 bg-charcoal p-8">
            {product.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image_url}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="font-display text-[10rem] font-light text-gold/80">
                M
              </span>
            )}
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">
              {product.category}
            </p>
            <h1 className="mt-3 font-display text-5xl font-light">
              {product.name}
            </h1>
            <div className="mt-6 h-px w-20 bg-gold/60" />

            {product.notes && (
              <p className="mt-6 text-sm tracking-wider text-ivory/60">
                {product.notes}
              </p>
            )}

            {product.description && (
              <p className="mt-6 leading-relaxed text-ivory/70">
                {product.description}
              </p>
            )}

            <p className="mt-8 font-display text-3xl text-gold">
              Rs. {product.price.toLocaleString("en-PK")}
              {product.size && (
                <span className="ml-3 text-sm text-ivory/50">
                  / {product.size}
                </span>
              )}
            </p>

            {product.in_stock ? (
              <a
                href={whatsappLink(settings.whatsapp_number, message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-block bg-gold px-10 py-4 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ivory"
              >
                Order on WhatsApp
              </a>
            ) : (
              <p className="mt-10 text-xs uppercase tracking-[0.3em] text-red-300/80">
                Currently out of stock
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
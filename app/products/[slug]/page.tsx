import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice, getProduct, products } from "@/lib/products";

type ProductDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Link className="text-sm font-bold text-emerald-700 hover:text-emerald-800" href="/products">
        Back to products
      </Link>
      <article className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-10 xl:items-start">
        <Image
          alt={`${product.name} product image`}
          className="aspect-[4/3] w-full rounded-lg border border-slate-200 bg-white object-cover shadow-sm sm:aspect-[16/10] lg:aspect-[5/4]"
          height={700}
          priority
          src={product.image}
          width={900}
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">{product.category}</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">{product.name}</h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{product.description}</p>
          <div className="mt-6 grid gap-3 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:items-center">
            <p className="text-2xl font-black text-slate-950 sm:text-3xl">{formatPrice(product.price)}</p>
            <p className="rounded-md bg-amber-100 px-3 py-2 text-sm font-bold text-amber-900">
              {product.rating}/5 customer rating
            </p>
          </div>
          <AddToCartButton className="mt-8 w-full sm:w-auto" slug={product.slug} />

          <section className="mt-10" aria-labelledby="specifications-heading">
            <h2 className="text-xl font-black text-slate-950 sm:text-2xl" id="specifications-heading">
              Specifications
            </h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {Object.entries(product.specs).map(([key, value]) => (
                <div className="rounded-lg border border-slate-200 bg-white p-4" key={key}>
                  <dt className="text-sm font-bold text-slate-500">{key}</dt>
                  <dd className="mt-1 font-semibold text-slate-950">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </main>
  );
}

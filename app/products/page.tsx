import type { Metadata } from "next";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Electro Mart's electronics catalog with search and category filtering for phones, computers, audio, cameras, and gaming products.",
};

type ProductsPageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { q = "", category = "" } = await searchParams;
  const query = q.toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.shortDescription.toLowerCase().includes(query);
    const matchesCategory = !category || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Catalog</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">Product Listing</h1>
        <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Search, filter, and compare electronic products for work, entertainment, photography, fitness, and gaming.
        </p>
      </header>

      <div className="mt-8">
        <ProductFilters />
      </div>

      <section className="mt-8" aria-labelledby="results-heading">
        <h2 className="text-xl font-black text-slate-950" id="results-heading">
          {filteredProducts.length} {filteredProducts.length === 1 ? "result" : "results"}
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 ? (
          <p className="mt-8 rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
            No products matched your filters. Try a broader search or choose another category.
          </p>
        ) : null}
      </section>
    </main>
  );
}

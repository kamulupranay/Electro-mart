import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover featured smartphones, laptops, headphones, and electronic devices from Electro Mart.",
};

const Home = () => {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Electronics store</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Upgrade your tech with the latest electronics.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Electro Mart brings together reliable smartphones, laptops, audio devices, cameras, wearables, and gaming devices in one simple store.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700" href="/products">
                Shop products
              </Link>
              <Link className="rounded-md border border-slate-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-slate-100" href="/about">
                Contact us
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              alt="Featured laptop product image"
              className="rounded-lg object-cover shadow-2xl"
              height={700}
              priority
              src="/products/laptop.jpg"
              width={900}
            />
            <div className="absolute -bottom-5 left-5 rounded-lg bg-slate-950 px-5 py-4 text-white shadow-xl">
              <p className="text-sm text-slate-300">Featured electronics</p>
              <p className="text-2xl font-black">From $199</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="featured-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-950" id="featured-heading">
              Featured Products
            </h2>
            <p className="mt-2 text-slate-600">Popular electronic products selected for performance, reliability, and everyday use.</p>
          </div>
          <Link className="text-sm font-bold text-emerald-700 hover:text-emerald-800" href="/products">
            View all products
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;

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
        <div className="mx-auto grid max-w-screen-2xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.9fr)] lg:px-8 lg:py-16 xl:gap-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Electronics store</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Upgrade your tech with the latest electronics.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Electro Mart brings together reliable smartphones, laptops, audio devices, cameras, wearables, and gaming devices in one simple store.
            </p>
            <div className="mt-8 grid gap-3 min-[420px]:flex min-[420px]:flex-wrap">
              <Link className="inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700" href="/products">
                Shop products
              </Link>
              <Link className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-slate-100" href="/about">
                Contact us
              </Link>
            </div>
          </div>
          <div className="relative mt-2 lg:mt-0">
            <Image
              alt="Featured laptop product image"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-2xl sm:aspect-[16/10] lg:aspect-[5/4]"
              height={700}
              priority
              src="/products/laptop.jpg"
              width={900}
            />
            <div className="absolute bottom-3 left-3 rounded-lg bg-slate-950 px-4 py-3 text-white shadow-xl sm:-bottom-5 sm:left-5 sm:px-5 sm:py-4">
              <p className="text-sm text-slate-300">Featured electronics</p>
              <p className="text-xl font-black sm:text-2xl">From $199</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8" aria-labelledby="featured-heading">
        <div className="grid gap-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl" id="featured-heading">
              Featured Products
            </h2>
            <p className="mt-2 text-slate-600">Popular electronic products selected for performance, reliability, and everyday use.</p>
          </div>
          <Link className="text-sm font-bold text-emerald-700 hover:text-emerald-800" href="/products">
            View all products
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;

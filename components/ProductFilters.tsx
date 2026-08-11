"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/products";

export function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`);
  }

  return (
    <section aria-labelledby="filter-heading" className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-base font-black text-slate-950" id="filter-heading">
        Find your electronic product
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_220px] lg:grid-cols-[1fr_260px]">
        <label className="text-sm font-semibold text-slate-700">
          Search products
          <input
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            defaultValue={searchParams.get("q") ?? ""}
            onChange={(event) => updateParam("q", event.target.value)}
            placeholder="Phone, laptop, headphones..."
            type="search"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Category
          <select
            className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            defaultValue={searchParams.get("category") ?? ""}
            onChange={(event) => updateParam("category", event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

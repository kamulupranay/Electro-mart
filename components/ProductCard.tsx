import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`}>
        <Image
          alt={`${product.name} product image`}
          className="aspect-[4/3] w-full object-cover"
          height={700}
          src={product.image}
          width={900}
        />
      </Link>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">{product.category}</p>
          <h3 className="mt-2 text-lg font-black text-slate-950">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-xl font-black text-slate-950">{formatPrice(product.price)}</p>
          <AddToCartButton slug={product.slug} />
        </div>
      </div>
    </article>
  );
}

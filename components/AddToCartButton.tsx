"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToCartButton({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const { addItem, isSessionReady } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      className={`inline-flex h-11 items-center justify-center rounded-md bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 ${className}`}
      disabled={!isSessionReady}
      type="button"
      onClick={() => {
        addItem(slug);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Added" : "Add to cart"}
    </button>
  );
}

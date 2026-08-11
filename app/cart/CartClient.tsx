"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatPrice, products } from "@/lib/products";

export function CartClient() {
  const { clearCart, isSessionReady, items, removeItem, subtotal, updateQuantity, userMode, userName } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const cartProducts = items
    .map((item) => ({
      ...item,
      product: products.find((product) => product.slug === item.slug),
    }))
    .filter((item) => item.product);

  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Checkout</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">Cart</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Checking out as {isSessionReady && userMode === "member" ? userName : "a guest"}. You can change this on the{" "}
          <Link className="font-bold text-emerald-700 hover:text-emerald-800" href="/login?redirectTo=/cart">
            login page
          </Link>
          .
        </p>
      </header>

      {cartProducts.length === 0 ? (
        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">Your cart is empty</h2>
          <p className="mt-2 text-slate-600">Add electronic products and they will appear here.</p>
          <Link className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 sm:w-auto" href="/products">
            Browse products
          </Link>
        </section>
      ) : (
        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_400px]">
          <section aria-labelledby="cart-items-heading" className="space-y-4">
            <h2 className="sr-only" id="cart-items-heading">
              Cart items
            </h2>
            {cartProducts.map(({ product, quantity, slug }) =>
              product ? (
                <article className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)_auto]" key={slug}>
                  <Image
                    alt={`${product.name} product image`}
                    className="aspect-[4/3] w-full rounded-md object-cover md:h-[120px] md:w-[140px] lg:h-[130px] lg:w-[160px]"
                    height={120}
                    src={product.image}
                    width={140}
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-black text-slate-950">{product.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{product.shortDescription}</p>
                    <button className="mt-3 text-sm font-bold text-red-700 hover:text-red-800" onClick={() => removeItem(slug)} type="button">
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 min-[420px]:grid-cols-[auto_1fr] min-[420px]:items-center md:col-start-2 lg:col-auto lg:flex lg:flex-col lg:items-end">
                    <label className="text-sm font-semibold text-slate-700 lg:text-right">
                      Qty
                      <input
                        className="ml-2 h-10 w-20 rounded-md border border-slate-300 px-3 text-slate-950 lg:ml-0 lg:mt-2"
                        min="0"
                        onChange={(event) => updateQuantity(slug, Number(event.target.value))}
                        type="number"
                        value={quantity}
                      />
                    </label>
                    <p className="text-lg font-black text-slate-950 min-[420px]:text-right">{formatPrice(product.price * quantity)}</p>
                  </div>
                </article>
              ) : null,
            )}
          </section>

          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:sticky xl:top-28" aria-labelledby="summary-heading">
            <h2 className="text-xl font-black text-slate-950 sm:text-2xl" id="summary-heading">
              Order Summary
            </h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-bold text-slate-950">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Estimated shipping</span>
                <span className="font-bold text-slate-950">Free</span>
              </div>
              <div className="border-t border-slate-200 pt-3 text-lg font-black">
                <div className="flex justify-between">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>
            <button
              className="mt-6 h-11 w-full rounded-md bg-slate-950 text-sm font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              disabled={!isSessionReady}
              onClick={() => {
                setCheckoutMessage(
                  userMode === "member"
                    ? `Checkout ready for ${userName}.`
                    : "Guest checkout ready. No account required.",
                );
              }}
              type="button"
            >
              Proceed to checkout
            </button>
            {checkoutMessage ? <p className="mt-3 text-sm font-semibold text-emerald-700">{checkoutMessage}</p> : null}
            <button className="mt-3 h-11 w-full rounded-md border border-slate-300 text-sm font-bold text-slate-950 hover:bg-slate-100" onClick={clearCart} type="button">
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

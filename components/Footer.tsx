import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-black">Electro Mart</p>
          <p className="mt-2 text-sm text-slate-300">
            Smartphones, computers, audio, cameras, wearables, and gaming electronics.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-300">Shop</h2>
          <Link className="mt-2 block text-sm text-white hover:text-amber-300" href="/products">
            All products
          </Link>
          <Link className="mt-2 block text-sm text-white hover:text-amber-300" href="/cart">
            Cart
          </Link>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-300">Contact</h2>
          <p className="mt-2 text-sm text-slate-300">hello@productmart.example</p>
          <p className="mt-1 text-sm text-slate-300">Mon-Fri, 9:00-18:00</p>
        </div>
      </div>
    </footer>
  );
}

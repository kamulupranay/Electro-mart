import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About and Contact",
  description:
    "Learn about Electro Mart's electronics catalog and contact the store team for support or partnerships.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">About our electronics store</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950">We curate reliable electronic products for everyday life.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Electro Mart is a compact demo storefront centered on smartphones, computers, audio devices, cameras, wearables, and gaming electronics.
            The catalog is intentionally small so electronic product discovery, cart behavior, and content structure stay clear.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-950">Contact Us</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-slate-950">Email</h3>
              <p className="mt-1 text-slate-600">hello@productmart.example</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-950">Support</h3>
              <p className="mt-1 text-slate-600">support@productmart.example</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-950">Location</h3>
              <p className="mt-1 text-slate-600">Remote-first team</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-950">Hours</h3>
              <p className="mt-1 text-slate-600">Mon-Fri, 9:00-18:00</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-3" aria-labelledby="approach-heading">
        <h2 className="sr-only" id="approach-heading">
          Development approach
        </h2>
        {["Clear electronics catalog", "Reusable store components", "Performance-minded"].map((item) => (
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" key={item}>
            <h3 className="text-xl font-black text-slate-950">{item}</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Built with semantic sections, typed electronic product data, local cart state, and optimized static routes where practical.
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

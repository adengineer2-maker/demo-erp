import { GalaxyBg } from "@/components/GalaxyBg";
import { faqs, industries, modules, plans, site } from "@/lib/site";

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-8 text-3xl font-bold tracking-tight">{children}</h2>
);
const btn = "inline-block rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground";

export function Hero() {
  const stock = [["Sales orders", "w-4/5"], ["Stock available", "w-3/5"], ["Receivables", "w-2/5"], ["Production", "w-2/3"]];
  return (
    <section className="dark relative isolate grid items-center gap-10 overflow-hidden rounded-2xl bg-slate-950 p-8 text-white lg:grid-cols-2">
      <GalaxyBg />
      <div className="relative">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Run your whole business from one ERP</h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">Accounts, stock, sales, production and payroll stay connected, so your reports match and decisions come faster.</p>
        <a href="#demo" className={`${btn} mt-8`}>Book a free demo</a>
      </div>
      <figure className="relative rounded-xl border bg-card p-6">
        {stock.map(([label, width]) => (
          <div key={label} className="mb-5">
            <p className="mb-2 text-sm">{label}</p>
            <div className="h-3 rounded bg-muted"><div className={`h-3 rounded bg-primary ${width}`} /></div>
          </div>
        ))}
        <figcaption className="text-xs text-muted-foreground">Illustrative dashboard</figcaption>
      </figure>
    </section>
  );
}
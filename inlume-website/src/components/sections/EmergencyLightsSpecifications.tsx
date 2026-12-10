import Image from 'next/image';
import Link from 'next/link';
import { emergencyProducts } from '@/data/products';

type SpecRow = [string, string];

const specificationSets: Record<string, { highlights: SpecRow[]; groups: { title: string; rows: SpecRow[] }[] }> = {
  'solar-handy-light': {
    highlights: [
      ['76', 'LEDs'],
      ['2', 'Strong magnets'],
      ['5–8 hrs', 'Battery life'],
      ['137.2 g', 'Lightweight'],
    ],
    groups: [
      {
        title: 'Electrical & Battery',
        rows: [
          ['Input voltage', '5V'],
          ['Wattage', '1W'],
          ['Battery voltage', '3.7V'],
          ['Battery capacity', '1200 / 1500 mAh'],
          ['Solar panel', '5V, 0.3W'],
          ['Charging time (USB)', '3 hours'],
          ['Battery life', '5–8 hours'],
        ],
      },
      {
        title: 'Light & Build',
        rows: [
          ['LED colours', 'CW / WW / NW / R / W / B'],
          ['LED quantity', '76 pcs'],
          ['Mounting', '2 magnets, 1 hook'],
          ['Dimensions', '214 × 48 × 28 mm'],
          ['Net weight', '137.2 g'],
          ['In the box', 'Data cable'],
          ['Warranty', '1 year'],
        ],
      },
    ],
  },
  'solar-square-flood-light': {
    highlights: [
      ['80', 'LED beads'],
      ['5', 'Colour options'],
      ['60 hrs', 'Red/blue strobe'],
      ['225 g', 'Lightweight'],
    ],
    groups: [
      {
        title: 'Electrical & Battery',
        rows: [
          ['Input voltage', '5V'],
          ['Power', '2.5W'],
          ['Battery voltage', '3.7V'],
          ['Battery capacity', '1000 / 1200 / 1500 mAh'],
          ['Solar panel', '0.3W'],
          ['Charging time', '2–3 hours'],
          ['Battery life', '5–7 hours'],
          ['Power bank output', '1.2A'],
        ],
      },
      {
        title: 'Light & Build',
        rows: [
          ['LED colours', 'CW / WW / NW / R / B'],
          ['White LEDs', '40 pcs'],
          ['Warm LEDs', '30 pcs'],
          ['Red + Blue LEDs', '5 + 5 pcs'],
          ['Dimensions', '123 × 102 × 37 mm'],
          ['Net weight', '225 g'],
          ['In the box', 'Data cable, copper ring'],
          ['Warranty', '1 year'],
        ],
      },
    ],
  },
};

export default function EmergencyLightsSpecifications() {
  return (
    <section id="emergency-lights" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-sky-600">Portable backup lighting</p>
            <h2 className="text-3xl font-black tracking-tight text-[#06315B] sm:text-4xl">
              Emergency <span className="text-amber-500">Lights</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Compact solar and rechargeable lights built for work areas, power cuts, camping, emergency response and everyday backup use.
            </p>
          </div>
          <Link
            href="/products?category=emergency-light"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#06315B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#06315B]/15 transition hover:-translate-y-0.5 hover:bg-[#0a4f8a]"
          >
            View emergency products
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {emergencyProducts.map((product) => {
            const specification = specificationSets[product.id];
            return (
              <article key={product.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative h-64 border-b border-slate-100 bg-white sm:h-72">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-5"
                    sizes="(max-width: 1280px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-600">Emergency light</p>
                      <h3 className="mt-2 text-2xl font-extrabold text-[#06315B]">{product.name}</h3>
                    </div>
                    <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{product.badge}</span>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {specification.highlights.map(([value, label]) => (
                      <div key={label} className="rounded-xl bg-sky-50 px-3 py-3 text-center">
                        <p className="text-lg font-black text-sky-700">{value}</p>
                        <p className="mt-1 text-[10px] font-medium leading-tight text-slate-500">{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {specification.groups.map((group) => (
                      <div key={group.title}>
                        <h4 className="rounded-t-lg bg-[#06315B] px-3 py-2 text-sm font-bold text-white">{group.title}</h4>
                        <dl className="divide-y divide-slate-100 border border-t-0 border-slate-200">
                          {group.rows.map(([label, value]) => (
                            <div key={label} className="flex items-start justify-between gap-3 px-3 py-2 text-xs">
                              <dt className="text-slate-500">{label}</dt>
                              <dd className="text-right font-bold text-[#06315B]">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

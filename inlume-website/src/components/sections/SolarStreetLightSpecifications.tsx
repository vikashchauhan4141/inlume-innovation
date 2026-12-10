import Image from 'next/image';
import Link from 'next/link';
import { solarProducts } from '@/data/products';

const commonSpecifications = [
  ['Colour temperature', solarProducts[0]?.colorTemp ?? '6500K'],
  ['Solar panel', 'Mono silicon / 6V'],
  ['Battery type', 'LiFePO4, protected'],
  ['Charging time', '5–10 hours'],
  ['Discharge time', '7–12 hours (radar mode)'],
  ['Remote distance', '10 m straight line'],
  ['Ingress protection', 'IP65 (panel side)'],
  ['Materials', 'ABS / tempered glass'],
  ['Brightness levels', '1–8 / multi-level'],
  ['Timers', '2 / 3 / 4 hours'],
];

const modelRows = [
  { label: 'LED source', value: (product: (typeof solarProducts)[number]) => product.ledSource },
  { label: 'Luminous flux', value: (product: (typeof solarProducts)[number]) => product.lumens },
  { label: 'Battery', value: (product: (typeof solarProducts)[number]) => `${product.voltage} / ${product.batteryCapacity}` },
  { label: 'Lamp dimensions', value: (product: (typeof solarProducts)[number]) => product.lampDimensions },
  { label: 'Panel size (mm)', value: (product: (typeof solarProducts)[number]) => product.panelSize },
  { label: 'Mounting hole', value: (product: (typeof solarProducts)[number]) => product.mountingHole },
  { label: 'Net weight', value: (product: (typeof solarProducts)[number]) => product.netWeight },
];

export default function SolarStreetLightSpecifications() {
  return (
    <section id="solar-street-lights" className="overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-sky-600">Technical specifications</p>
            <h2 className="text-3xl font-black tracking-tight text-[#06315B] sm:text-4xl">
              Solar Street <span className="text-amber-500">Light Range</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Reliable, self-contained solar lighting with protected LiFePO4 batteries, radar sensing and a choice of one to four solar panels.
            </p>
          </div>
          <Link
            href="/products?category=solar-street-light"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#06315B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#06315B]/15 transition hover:-translate-y-0.5 hover:bg-[#0a4f8a]"
          >
            View solar products
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {solarProducts.map((product) => (
            <article key={product.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl">
              <div className="relative h-52 overflow-hidden bg-slate-50">
                <div className="absolute left-4 top-4 z-10 rounded-full bg-[#06315B] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {product.panelCount} {product.panelCount === 1 ? 'Panel' : 'Panels'}
                </div>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-3 transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-[#06315B]">{product.name}</h3>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                  <div>
                    <p className="h-8 text-[10px] font-semibold uppercase leading-4 tracking-wider text-slate-400">Luminous flux</p>
                    <p className="mt-1 whitespace-nowrap text-[13px] font-bold tracking-tight text-[#06315B] sm:text-sm">{product.lumens}</p>
                  </div>
                  <div>
                    <p className="h-8 text-[10px] font-semibold uppercase leading-4 tracking-wider text-slate-400">Battery</p>
                    <p className="mt-1 whitespace-nowrap text-[13px] font-bold tracking-tight text-[#06315B] sm:text-sm">{product.batteryCapacity}</p>
                  </div>
                  <div>
                    <p className="h-8 text-[10px] font-semibold uppercase leading-4 tracking-wider text-slate-400">Colour temp.</p>
                    <p className="mt-1 whitespace-nowrap text-[13px] font-bold tracking-tight text-[#06315B] sm:text-sm">{product.colorTemp}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs font-medium text-slate-500">LiFePO4 protected · {product.voltage}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-5 flex items-center gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-600">Common to all models</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#06315B]">Shared product specifications</h3>
            </div>
            <div className="hidden h-px flex-1 bg-slate-200 sm:block" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {commonSpecifications.map(([label, value]) => (
              <div key={label} className="rounded-xl border-l-4 border-sky-500 bg-slate-100 px-4 py-3">
                <p className="text-[11px] font-medium text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-bold leading-snug text-[#06315B]">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-5 flex items-center gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-600">Model-wise specifications</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#06315B]">Compare the complete range</h3>
            </div>
            <div className="hidden h-px flex-1 bg-slate-200 sm:block" />
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="min-w-[760px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#06315B] text-white">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold sm:px-5">Specification</th>
                  {solarProducts.map((product) => (
                    <th scope="col" key={product.id} className="px-4 py-4 text-center font-bold sm:px-5">
                      {product.panelCount} {product.panelCount === 1 ? 'Panel' : 'Panels'}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modelRows.map((row, index) => (
                  <tr key={row.label} className={index % 2 === 0 ? 'bg-slate-100' : 'bg-white'}>
                    <th scope="row" className="whitespace-nowrap px-4 py-3 font-bold text-[#06315B] sm:px-5">{row.label}</th>
                    {solarProducts.map((product) => (
                      <td key={`${row.label}-${product.id}`} className="whitespace-nowrap px-4 py-3 text-center text-slate-700 sm:px-5">
                        {row.value(product)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

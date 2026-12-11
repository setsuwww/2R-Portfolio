
import { ArrowUpRight } from "lucide-react";

export default function Footer({ data }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#080808] px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <a
              href="#home"
              className="text-xl font-semibold tracking-[-0.05em] text-white"
            >
              R.R
            </a>
            <p className="mt-2 text-xs text-white/35">
              Building things with purpose.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {data.map((person) => (
              <div key={person.name} className="flex flex-col gap-2">
                <span className="text-xs font-medium text-white">
                  {person.name}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#home"
            className="group flex items-center gap-2 text-xs text-white/45 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 text-[11px] text-white/30 sm:flex-row">
          <p>© {year} R.R Portfolio. All rights reserved.</p>
          <p>Designed with intention.</p>
        </div>

      </div>
    </footer>
  );
}

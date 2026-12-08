import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, MapPin } from 'lucide-react';

const EXPLORE_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/maquinas', label: 'Máquinas' },
  { href: '/materiais', label: 'Materiais' },
  { href: '/capacitacoes', label: 'Capacitações' },
];

const SERVICE_LINKS = [
  { href: '/pedidos', label: 'Pedidos de fabricação' },
  { href: '/emprestimos', label: 'Empréstimos' },
  { href: '/normas', label: 'Normas de uso' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050b33] text-white">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#ff2a55] via-[#7000ff] via-55% to-[#00ff9d]"
      />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-95">
              <Image
                src="/lab-maker-logo.png"
                alt="Lab Maker"
                width={170}
                height={48}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
              Espaço de criação, prototipagem e aprendizagem colaborativa para transformar ideias em projetos reais.
            </p>

            <div className="mt-5 flex items-center gap-2" aria-label="Cores do Lab Maker">
              <span className="h-3 w-3 rounded-full bg-[#ff2a55]" />
              <span className="h-3 w-3 rounded-full bg-[#7000ff]" />
              <span className="h-3 w-3 rounded-full bg-[#00ff19]" />
              <span className="h-3 w-3 rounded-full bg-[#ff6a00]" />
            </div>
          </div>

          <nav aria-label="Explorar o Lab Maker">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00ff9d]">Explorar</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition-colors hover:text-[#00ff9d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Serviços e orientações">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00ff9d]">Serviços</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition-colors hover:text-[#00ff9d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#00ff9d]" />
              <span>Consulte as normas antes de utilizar o espaço.</span>
            </div>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00ff9d]" />
            <span>IFSULDEMINAS • Câmpus Poços de Caldas</span>
          </p>
          <p>Lab Maker — Centro de Empreendedorismo e Inovação</p>
        </div>
      </div>
    </footer>
  );
}

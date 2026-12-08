'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type SessionUser = {
  nome?: string;
  name?: string;
  email?: string;
};

function getStoredUserName(): string | null {
  if (typeof window === 'undefined') return null;

  const candidateKeys = ['user', 'usuario', 'auth_user', 'maker_user'];

  for (const key of candidateKeys) {
    const raw = window.localStorage.getItem(key);
    if (!raw) continue;

    try {
      const parsed = JSON.parse(raw) as SessionUser | { user?: SessionUser };
      const target = 'user' in parsed && parsed.user ? parsed.user : (parsed as SessionUser);
      const displayName = target?.nome || target?.name || target?.email;
      if (displayName && typeof displayName === 'string') {
        return displayName.trim().split(' ')[0];
      }
    } catch {
      // Ignora valores que não sejam JSON válido
    }
  }

  return null;
}

export default function NotFoundPage() {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    setUserName(getStoredUserName());
  }, []);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f7fb] px-4 py-12 text-[#050b33]">
      {/* Detalhe decorativo sutil no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7000ff]/10 blur-3xl"
      />

      <section className="relative w-full max-w-xl rounded-3xl border border-[#dfe4ee] bg-white p-8 shadow-lg shadow-[#050b33]/5 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#7000ff]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7000ff]">
            <span className="h-2 w-2 rounded-full bg-[#7000ff]" />
            Erro 404 · Rota não encontrada
          </span>

          <span className="rounded-full border border-[#dfe4ee] bg-[#f5f7fb] px-3 py-1 text-xs font-medium text-[#56617d]">
            {userName ? `Olá, ${userName}` : 'Visitante'}
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#050b33] sm:text-4xl">
          {userName
            ? `${userName}, essa rota ainda não existe por aqui.`
            : 'Essa página ainda não está disponível.'}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#56617d]">
          O endereço acessado não foi encontrado ou ainda está em construção no ambiente do laboratório.
          Escolha um atalho abaixo para continuar navegando sem perder o fluxo.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#050b33] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#101d5e]"
          >
            Início
          </Link>

          <Link
            href="/maquinas"
            className="inline-flex items-center justify-center rounded-xl border border-[#dfe4ee] bg-white px-4 py-3 text-sm font-semibold text-[#050b33] transition hover:border-[#050b33]/30 hover:bg-[#f5f7fb]"
          >
            Máquinas
          </Link>

          <Link
            href="/materiais"
            className="inline-flex items-center justify-center rounded-xl border border-[#dfe4ee] bg-white px-4 py-3 text-sm font-semibold text-[#050b33] transition hover:border-[#050b33]/30 hover:bg-[#f5f7fb]"
          >
            Materiais
          </Link>
        </div>

        <div className="mt-6 border-t border-[#eef2f7] pt-4 text-xs text-[#73809e]">
          Dica: verifique a URL na barra de endereço ou retorne ao menu principal do lab.
        </div>
      </section>
    </main>
  );
}

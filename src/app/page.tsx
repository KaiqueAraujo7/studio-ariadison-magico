
"use client";

import { useState } from "react";

const initialAppointments = [
  { id: 1, time: "09:00", name: "Gabriel Santos", service: "Corte + Barba", professional: "Ariadison", price: 65, status: "Concluído" },
  { id: 2, time: "10:00", name: "Lucas Oliveira", service: "Corte social", professional: "Ariadison", price: 40, status: "Em atendimento" },
  { id: 3, time: "11:00", name: "Matheus Costa", service: "Degradê", professional: "João", price: 45, status: "Confirmado" },
  { id: 4, time: "13:00", name: "Pedro Henrique", service: "Corte + Sobrancelha", professional: "Ariadison", price: 55, status: "Confirmado" },
  { id: 5, time: "14:30", name: "Rafael Almeida", service: "Barba", professional: "João", price: 30, status: "Aguardando" },
];

const navigation = [
  { name: "Dashboard", icon: "▦" },
  { name: "Agenda", icon: "▣" },
  { name: "Agendamentos", icon: "◷" },
  { name: "Clientes", icon: "♙" },
  { name: "Profissionais", icon: "♟" },
  { name: "Serviços", icon: "✂" },
  { name: "Financeiro", icon: "R$" },
  { name: "Relatórios", icon: "▤" },
];

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newService, setNewService] = useState("Corte social");
  const [newTime, setNewTime] = useState("15:00");
  const [newProfessional, setNewProfessional] = useState("Ariadison");

  const filteredAppointments = appointments.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  function addAppointment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newName.trim()) return;

    setAppointments((current) => [
      ...current,
      {
        id: Date.now(),
        time: newTime,
        name: newName,
        service: newService,
        professional: newProfessional,
        price: newService === "Corte + Barba" ? 65 : newService === "Barba" ? 30 : 40,
        status: "Confirmado",
      },
    ].sort((a, b) => a.time.localeCompare(b.time)));

    setNewName("");
    setShowForm(false);
    setActive("Agenda");
  }

  const todayRevenue = appointments
    .filter((item) => item.status === "Concluído")
    .reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#101010] p-6 lg:flex">
          <div className="mb-12">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c9a45c]/50 bg-[#c9a45c]/10 text-xl text-[#d5b574]">
                ✦
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.16em]">STUDIO</p>
                <p className="text-[10px] tracking-[0.24em] text-[#c9a45c]">ARIADISON O MAGICO</p>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">Painel de gestão</p>
          </div>

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">Menu principal</p>
          <nav className="flex flex-1 flex-col gap-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                  active === item.name
                    ? "border border-[#c9a45c]/20 bg-[#c9a45c]/10 text-[#d8b875]"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <span className="w-5 text-center text-base">{item.icon}</span>
                {item.name}
                {item.name === "Agendamentos" && (
                  <span className="ml-auto rounded-full bg-[#c9a45c]/15 px-2 py-0.5 text-[10px] text-[#d8b875]">
                    {appointments.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="text-xs font-semibold text-white">STUDIO ARIADISON</p>
            <p className="mt-1 text-[11px] text-zinc-500">Sistema de gestão</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-zinc-500">Ambiente de demonstração</span>
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] bg-[#101010] px-5 py-5 md:px-9">
            <div>
              <p className="text-xs text-zinc-500">STUDIO ARIADISON O MAGICO / Gestão</p>
              <h1 className="mt-1 text-xl font-semibold">{active}</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-xs font-medium">Administrador</p>
                <p className="text-[10px] text-zinc-500">Acesso de gestão</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a45c]/40 bg-[#c9a45c]/10 font-semibold text-[#d8b875]">
                A
              </div>
            </div>
          </header>

          <div className="border-b border-white/[0.07] bg-[#101010] px-4 py-2 lg:hidden">
            <div className="flex gap-2 overflow-x-auto">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActive(item.name)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs ${
                    active === item.name ? "bg-[#c9a45c]/15 text-[#d8b875]" : "text-zinc-400"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-[1500px] p-5 md:p-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#c9a45c]">Visão geral</p>
                <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                  {active === "Dashboard" ? "Bem-vindo ao Studio." : active}
                </h2>
                <p className="mt-2 text-sm text-zinc-500">
                  {active === "Dashboard"
                    ? "Aqui está o resumo da sua barbearia hoje."
                    : `Acompanhe e gerencie ${active.toLowerCase()} do Studio.`}
                </p>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="rounded-xl bg-[#c9a45c] px-5 py-3 text-sm font-semibold text-[#17130b] transition hover:bg-[#dfbd79]"
              >
                + Novo agendamento
              </button>
            </div>

            {(active === "Dashboard" || active === "Financeiro") && (
              <>
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Agendamentos hoje", value: appointments.length.toString(), detail: "Horários registrados", icon: "◷" },
                    { label: "Faturamento concluído", value: `R$ ${todayRevenue.toFixed(2).replace(".", ",")}`, detail: "Valores demonstrativos", icon: "R$" },
                    { label: "Em atendimento", value: appointments.filter((a) => a.status === "Em atendimento").length.toString(), detail: "Atendimentos em andamento", icon: "✂" },
                    { label: "Clientes agendados", value: appointments.length.toString(), detail: "Na agenda de hoje", icon: "♙" },
                  ].map((card) => (
                    <div key={card.label} className="rounded-2xl border border-white/[0.07] bg-[#111111] p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-zinc-500">{card.label}</p>
                        <span className="text-lg text-[#c9a45c]">{card.icon}</span>
                      </div>
                      <p className="mt-5 text-3xl font-semibold tracking-tight">{card.value}</p>
                      <p className="mt-2 text-[11px] text-zinc-600">{card.detail}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
              <div className="rounded-2xl border border-white/[0.07] bg-[#111111]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-5">
                  <div>
                    <h3 className="font-semibold">Agenda do dia</h3>
                    <p className="mt-1 text-xs text-zinc-500">Acompanhe os próximos atendimentos</p>
                  </div>
                  <button onClick={() => setActive("Agenda")} className="text-xs text-[#d8b875] hover:underline">
                    Ver agenda →
                  </button>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {filteredAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                      <div className="w-14 shrink-0">
                        <p className="text-sm font-semibold text-[#d8b875]">{appointment.time}</p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-sm font-semibold text-zinc-300">
                        {appointment.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{appointment.name}</p>
                        <p className="mt-1 truncate text-xs text-zinc-500">{appointment.service} · {appointment.professional}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">R$ {appointment.price.toFixed(2).replace(".", ",")}</p>
                        <span className={`mt-1 inline-block rounded-full px-2 py-1 text-[9px] ${
                          appointment.status === "Concluído"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : appointment.status === "Em atendimento"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-[#c9a45c]/10 text-[#d8b875]"
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <p className="p-8 text-center text-sm text-zinc-500">Nenhum agendamento encontrado.</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-white/[0.07] bg-[#111111] p-5">
                  <h3 className="font-semibold">Resumo do Studio</h3>
                  <p className="mt-1 text-xs text-zinc-500">Indicadores demonstrativos</p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-zinc-400">Ariadison</span>
                        <span className="text-zinc-300">{appointments.filter((a) => a.professional === "Ariadison").length} horários</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full w-3/4 rounded-full bg-[#c9a45c]" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-zinc-400">João</span>
                        <span className="text-zinc-300">{appointments.filter((a) => a.professional === "João").length} horários</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full w-1/2 rounded-full bg-[#c9a45c]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#c9a45c]/20 bg-gradient-to-br from-[#c9a45c]/10 to-transparent p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#d8b875]">Experiência premium</p>
                  <h3 className="mt-3 text-xl font-semibold">Seu estilo começa aqui.</h3>
                  <p className="mt-2 text-xs leading-6 text-zinc-400">
                    Organização, atendimento e qualidade em um só lugar.
                  </p>
                  <div className="mt-5 text-3xl text-[#c9a45c]">✦</div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#111111] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">Agendamentos cadastrados</p>
                  <p className="mt-1 text-xs text-zinc-500">Pesquise os clientes da demonstração</p>
                </div>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar cliente..."
                  className="w-full rounded-lg border border-white/10 bg-black px-4 py-2 text-xs outline-none focus:border-[#c9a45c] sm:w-64"
                />
              </div>
            </div>

            <p className="mt-8 text-center text-[10px] tracking-[0.15em] text-zinc-700">
              STUDIO ARIADISON O MAGICO · SISTEMA DE GESTÃO · DEMONSTRAÇÃO
            </p>
          </div>
        </section>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={addAppointment} className="w-full max-w-md rounded-2xl border border-white/10 bg-[#151515] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#c9a45c]">Novo registro</p>
                <h2 className="mt-1 text-xl font-semibold">Agendar cliente</h2>
              </div>
              <button type="button" onClick={() => setShowForm(false)} className="text-xl text-zinc-500 hover:text-white">×</button>
            </div>

            <label className="mb-2 block text-xs text-zinc-400">Nome do cliente</label>
            <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Digite o nome" className="mb-4 w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-[#c9a45c]" />

            <label className="mb-2 block text-xs text-zinc-400">Serviço</label>
            <select value={newService} onChange={(e) => setNewService(e.target.value)} className="mb-4 w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-[#c9a45c]">
              <option>Corte social</option>
              <option>Corte + Barba</option>
              <option>Barba</option>
              <option>Degradê</option>
              <option>Corte + Sobrancelha</option>
            </select>

            <label className="mb-2 block text-xs text-zinc-400">Profissional</label>
            <select value={newProfessional} onChange={(e) => setNewProfessional(e.target.value)} className="mb-4 w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-[#c9a45c]">
              <option>Ariadison</option>
              <option>João</option>
            </select>

            <label className="mb-2 block text-xs text-zinc-400">Horário</label>
            <input required type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="mb-6 w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-[#c9a45c]" />

            <button type="submit" className="w-full rounded-xl bg-[#c9a45c] py-3 text-sm font-bold text-black transition hover:bg-[#dfbd79]">
              Salvar agendamento
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

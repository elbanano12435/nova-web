// NOVA — Hero, Bento Grid, Footer, App
const { useState: useAppState } = React;

const NOVA_AGENTS = [
  {
    id: "magnus",
    name: "MAGNUS",
    tag: "NÚCLEO",
    desc: "Agente y asistente de tu computador y vida personal. El núcleo central del ecosistema.",
    sim: "magnus.os — asistente personal",
    big: true,
  },
  {
    id: "axon",
    name: "AXON",
    tag: "RESTAURANTES",
    desc: "Automatización de pedidos y crecimiento para restaurantes.",
    sim: "axon.orders — pedidos en vivo",
  },
  {
    id: "barber",
    name: "BARBER IA",
    tag: "BARBERÍAS",
    desc: "Gestión inteligente de turnos y agenda, sin intervención humana.",
    sim: "barber.agenda — reservas autónomas",
  },
  {
    id: "cortex",
    name: "CORTEX",
    tag: "EMPRESAS",
    desc: "Atención al cliente masiva, 24/7, con respuestas en segundos.",
    sim: "cortex.support — soporte 24/7",
  },
  {
    id: "mentor",
    name: "MENTOR IA",
    tag: "TALENTO",
    desc: "Onboarding y soporte corporativo interno: cultura, pagos y documentos sin fricción.",
    sim: "mentor.onboarding — talento en vivo",
  },
];

/* ---------- HERO ---------- */

function Hero() {
  const goSim = () => {
    const el = document.getElementById("ecosistema");
    if (el) window.scrollTo({ top: el.offsetTop - 40, behavior: "smooth" });
  };
  return (
    <header data-screen-label="Hero" className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 pt-24 pb-14 text-center overflow-hidden">
      <div className="hero-glow" aria-hidden="true"></div>
      <img src="assets/nova-n.png" alt="Logo NOVA" className="logo-n hero-logo w-24 md:w-32 mb-10 animate-fade-1"></img>
      <p className="font-mono text-[11px] md:text-xs tracking-[0.5em] text-[var(--accent)] uppercase mb-8 animate-fade-1">
        NOVA · Matriz de agentes
      </p>
      <h1 className="max-w-5xl text-4xl md:text-7xl font-medium leading-[1.05] tracking-tight text-white animate-fade-2">
        El ecosistema de Inteligencia Artificial que{" "}
        <span className="text-glow">redefine el mañana</span>.
      </h1>
      <p className="max-w-xl mt-8 text-base md:text-lg text-white/45 leading-relaxed animate-fade-3">
        Una matriz de agentes autónomos — MAGNUS, AXON, BARBER IA, CORTEX y MENTOR IA —
        que trabajan por ti mientras tú decides el futuro.
      </p>
      <div className="mt-12 animate-fade-3">
        <button onClick={goSim} className="glow-btn group relative rounded-full p-px overflow-hidden">
          <span className="relative z-10 flex items-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition-colors group-hover:bg-[#0b0b0e]">
            Explorar el ecosistema
            <span className="font-mono text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1">{"→"}</span>
          </span>
        </button>
      </div>
      <p className="hidden min-[500px]:block absolute bottom-8 font-mono text-[10px] tracking-[0.3em] text-white/20 uppercase">Scroll para descubrir</p>
    </header>
  );
}

/* ---------- BENTO GRID ---------- */

function AgentCard({ agent, active, onSelect }) {
  return (
    <button
      onClick={() => onSelect(agent.id)}
      aria-pressed={active}
      className={
        "agent-card group relative text-left rounded-2xl border p-6 md:p-8 transition-all duration-500 outline-none " +
        (agent.big ? "md:col-span-2 md:row-span-2 md:p-10 " : "") +
        (active
          ? "border-[var(--accent)]/60 bg-white/[0.05] shadow-[0_0_60px_-15px_var(--accent-glow)]"
          : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]")
      }
    >
      <div className="flex items-center justify-between mb-5">
        <span className={"font-mono text-[10px] tracking-[0.3em] px-2.5 py-1 rounded-full border transition-colors duration-500 " +
          (active ? "border-[var(--accent)]/50 text-[var(--accent)]" : "border-white/15 text-white/40")}>
          {agent.tag}
        </span>
        <span className={"w-2 h-2 rounded-full transition-all duration-500 " + (active ? "bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" : "bg-white/15")}></span>
      </div>
      <h3 className={"font-medium tracking-tight text-white mb-3 " + (agent.big ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl")}>
        {agent.name}
      </h3>
      <p className={"text-white/45 leading-relaxed " + (agent.big ? "text-base md:text-lg max-w-md" : "text-sm")}>
        {agent.desc}
      </p>
      <p className={"mt-6 font-mono text-[11px] transition-colors duration-500 " + (active ? "text-[var(--accent)]" : "text-white/25 group-hover:text-white/45")}>
        {active ? "● simulando abajo" : "ver simulación →"}
      </p>
    </button>
  );
}

function Ecosystem({ active, onSelect }) {
  return (
    <section id="ecosistema" data-screen-label="Ecosistema" className="relative max-w-6xl mx-auto px-6 pt-28 pb-16">
      <p className="font-mono text-[11px] tracking-[0.4em] text-[var(--accent)] uppercase mb-4">01 · El ecosistema</p>
      <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-14 max-w-2xl">
        Cinco agentes. Una sola inteligencia.
      </h2>
      <div className="grid md:grid-cols-4 md:grid-rows-2 gap-4">
        {NOVA_AGENTS.map((a) => (
          <AgentCard key={a.id} agent={a} active={active === a.id} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

/* ---------- SIMULACIÓN ---------- */

function Simulator({ active }) {
  const agent = NOVA_AGENTS.find((a) => a.id === active);
  const sims = { magnus: MagnusSim, axon: AxonSim, barber: BarberSim, cortex: CortexSim, mentor: MentorSim };
  const Sim = sims[active];
  const backToGrid = () => {
    const el = document.getElementById("ecosistema");
    if (el) window.scrollTo({ top: el.offsetTop - 56, behavior: "smooth" });
  };
  return (
    <section id="simulador" data-screen-label="Simulación en vivo" className="relative max-w-6xl mx-auto px-6 pb-28 scroll-mt-20">
      <div className="sim-glow" aria-hidden="true"></div>
      <button
        onClick={backToGrid}
        className="group mb-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-white/35 hover:text-[var(--accent)] transition-colors outline-none"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
        Volver a los agentes
      </button>
      <p className="font-mono text-[11px] tracking-[0.4em] text-[var(--accent)] uppercase mb-4">02 · Simulación en vivo</p>
      <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-12">
        Así trabaja <span className="text-glow">{agent.name}</span>.
      </h2>
      <div key={active} className="sim-enter">
        <SimWindow title={agent.sim}>
          <Sim />
        </SimWindow>
      </div>
      <div key={active + "-det"}>
        <AgentDetails agentId={active} />
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */

function Footer() {
  return (
    <footer data-screen-label="Footer" className="border-t border-white/[0.06] py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="assets/nova-n.png" alt="" className="logo-n h-7 w-auto"></img>
          <p className="font-mono text-sm tracking-[0.4em] text-white">
            NOVA<span className="text-[var(--accent)]">_</span>
          </p>
        </div>
        <p className="font-mono text-[11px] text-white/30 tracking-wider text-center">
          {"©"} 2049 NOVA SYSTEMS · TRANSMITIDO DESDE EL FUTURO · TODOS LOS DERECHOS RESERVADOS
        </p>
        <p className="font-mono text-[11px] text-white/30">v4.2.0-orbit</p>
      </div>
    </footer>
  );
}

/* ---------- APP ---------- */

const NOVA_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#67e8f9",
  "glow": 55,
  "bg": "#050505"
}/*EDITMODE-END*/;

function NovaApp() {
  const [t, setTweak] = useTweaks(NOVA_TWEAK_DEFAULTS);
  const [active, setActive] = useAppState("magnus");

  const selectAgent = (id) => {
    setActive(id);
    requestAnimationFrame(() => {
      const el = document.getElementById("simulador");
      if (el) window.scrollTo({ top: el.offsetTop - 56, behavior: "smooth" });
    });
  };

  const accentGlow = t.accent + Math.round((t.glow / 100) * 255).toString(16).padStart(2, "0");

  return (
    <div
      className="min-h-screen text-white antialiased selection:bg-[var(--accent)] selection:text-black"
      style={{ "--accent": t.accent, "--accent-glow": accentGlow, "--glow-opacity": t.glow / 100, backgroundColor: t.bg }}
    >
      <nav className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-10 h-16 border-b border-white/[0.05] bg-black/30 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <img src="assets/nova-n.png" alt="" className="logo-n h-6 w-auto"></img>
          <p className="font-mono text-sm tracking-[0.4em]">NOVA<span className="text-[var(--accent)]">_</span></p>
        </div>
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase hidden md:block">matriz de agentes · 2049</p>
      </nav>

      <Hero />
      <Ecosystem active={active} onSelect={selectAgent} />
      <Simulator active={active} />
      <TrustSection />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Neón" />
        <TweakColor label="Acento" value={t.accent}
          options={["#67e8f9", "#a78bfa", "#6ee7a0", "#fda4af"]}
          onChange={(v) => setTweak("accent", v)} />
        <TweakSlider label="Intensidad del glow" value={t.glow} min={0} max={100} unit="%"
          onChange={(v) => setTweak("glow", v)} />
        <TweakSection label="Fondo" />
        <TweakColor label="Negro base" value={t.bg}
          options={["#000000", "#050505", "#07070c"]}
          onChange={(v) => setTweak("bg", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<NovaApp />);

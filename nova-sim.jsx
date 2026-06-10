// NOVA — Simuladores de agentes (MAGNUS / AXON / BARBER IA / CORTEX)
const { useState, useEffect, useRef } = React;

/* ---------- utilidades ---------- */

function useCycle(steps, interval, deps = []) {
  // avanza un índice cíclicamente; se reinicia cuando cambian deps
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    const id = setInterval(() => setI((v) => (v + 1) % steps), interval);
    return () => clearInterval(id);
  }, deps); // eslint-disable-line
  return i;
}

/* ---------- chrome de ventana ---------- */

function SimWindow({ title, children }) {
  return (
    <div className="relative w-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden shadow-[0_0_80px_-20px_var(--accent-glow)]">
      <div className="flex items-center gap-3 px-5 h-11 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-white/15"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"></span>
        </div>
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">{title}</span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-[var(--accent)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse"></span>
          LIVE
        </span>
      </div>
      <div className="p-5 md:p-7 min-h-[380px]">{children}</div>
    </div>
  );
}

/* ---------- MAGNUS ---------- */

const MAGNUS_LINES = [
  "> Magnus: Optimizando entorno de desarrollo...",
  "> Leyendo agenda personal... 3 eventos hoy",
  "> Sincronizando archivos locales → nube [OK]",
  "> Redactando borrador: respuesta a cliente...",
  "> Limpieza de memoria: 1.2 GB liberados",
  "> Magnus: Todo listo. Esperando tu voz...",
];

const MAGNUS_TASKS = [
  "Backup nocturno completado",
  "Reunión de las 10:00 reagendada",
  "Inbox: 14 correos triados",
  "Build de producción verificada",
];

function VoiceWave() {
  const bars = [12, 28, 44, 64, 38, 70, 52, 86, 60, 92, 66, 80, 48, 72, 56, 36, 58, 30, 46, 20, 34, 14];
  return (
    <div className="flex items-center justify-center gap-[5px] h-28" aria-label="Onda de voz de Magnus">
      {bars.map((h, i) => (
        <span
          key={i}
          className="eq-bar w-[4px] rounded-full bg-[var(--accent)]"
          style={{ height: h + "%", animationDelay: (i * 0.09) % 1.1 + "s", animationDuration: 0.9 + (i % 5) * 0.14 + "s" }}
        ></span>
      ))}
    </div>
  );
}

function TypingTerminal({ lines }) {
  const [done, setDone] = useState([]);
  const [current, setCurrent] = useState("");
  const state = useRef({ line: 0, char: 0 });

  useEffect(() => {
    setDone([]); setCurrent(""); state.current = { line: 0, char: 0 };
    const id = setInterval(() => {
      const s = state.current;
      const text = lines[s.line];
      if (s.char < text.length) {
        s.char += 2;
        setCurrent(text.slice(0, s.char));
      } else {
        setDone((d) => {
          const next = [...d, text].slice(-4);
          return next;
        });
        setCurrent("");
        s.char = 0;
        s.line = (s.line + 1) % lines.length;
      }
    }, 45);
    return () => clearInterval(id);
  }, [lines]);

  return (
    <div className="font-mono text-[12px] md:text-[13px] leading-6 text-white/55 rounded-xl border border-white/[0.07] bg-black/40 p-4 h-44 overflow-hidden flex flex-col justify-end">
      {done.map((l, i) => (
        <div key={i} className="truncate opacity-60">{l}</div>
      ))}
      <div className="text-[var(--accent)] truncate">
        {current}
        <span className="caret">_</span>
      </div>
    </div>
  );
}

function MagnusSim() {
  const step = useCycle(MAGNUS_TASKS.length + 1, 2200);
  return (
    <div className="grid md:grid-cols-2 gap-6 items-stretch">
      <div className="flex flex-col gap-5">
        <div className="rounded-xl border border-white/[0.07] bg-black/30 px-4 py-5">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-2 text-center">Escuchando</p>
          <VoiceWave />
        </div>
        <TypingTerminal lines={MAGNUS_LINES} />
      </div>
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-4">Tareas completadas</p>
        <ul className="flex flex-col gap-3">
          {MAGNUS_TASKS.map((t, i) => (
            <li
              key={i}
              className={"flex items-center gap-3 rounded-lg border px-4 py-3 transition-all duration-700 " +
                (i < step
                  ? "border-white/10 bg-white/[0.04] opacity-100 translate-y-0"
                  : "border-transparent bg-transparent opacity-20 translate-y-1")}
            >
              <span className={"w-5 h-5 shrink-0 rounded-full grid place-items-center text-[10px] font-mono transition-colors duration-700 " +
                (i < step ? "bg-[var(--accent)] text-black" : "border border-white/20 text-transparent")}>
                {"✓"}
              </span>
              <span className="text-sm text-white/70">{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-5 font-mono text-[11px] text-white/30">magnus.core · uptime 99.99%</p>
      </div>
    </div>
  );
}

/* ---------- AXON ---------- */

function ChatBubble({ from, name, children, visible }) {
  const isBot = from === "bot";
  return (
    <div
      className={"px-4 py-3 rounded-lg text-sm max-w-[88%] transition-all duration-700 " +
        (visible ? "opacity-100 translate-y-0 " : "opacity-0 translate-y-2 ") +
        (isBot
          ? "self-end border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-white/85"
          : "self-start bg-white/[0.06] text-white/70")}
    >
      {isBot && <span className="block font-mono text-[9px] tracking-[0.2em] text-[var(--accent)] mb-1">{name}</span>}
      {children}
    </div>
  );
}

const AXON_CHAT = [
  { from: "user", text: "buenas, quiero una hamburguesa" },
  { from: "bot", text: "¡Con gusto! ¿La quieres en combo con papas y gaseosa?" },
  { from: "user", text: "sisas, a la Calle 45 #12-30" },
  { from: "bot", text: "Listo ✓ Combo hamburguesa $28.500 + domicilio $4.000 = $32.500. ¿Pagas en efectivo o transferencia?" },
  { from: "user", text: "efectivo con 50" },
  { from: "bot", text: "Perfecto — tu vuelto: $17.500. Pedido confirmado, llega en ~35 min." },
];

const AXON_JSON = [
  "{",
  "  \"cliente\": \"+57 301 ···\",",
  "  \"items\": [{ \"item\": \"Combo hamburguesa\",",
  "             \"cant\": 1, \"precio\": 28500 }],",
  "  \"modalidad\": \"domicilio\",",
  "  \"direccion\": \"Calle 45 #12-30\",",
  "  \"pago\": { \"metodo\": \"efectivo\",",
  "            \"paga_con\": 50000, \"vuelto\": 17500 },",
  "  \"total\": 32500",
  "}",
];

function AxonSim() {
  const total = AXON_CHAT.length + AXON_JSON.length + 2;
  const step = useCycle(total, 1100);
  const jsonShown = Math.max(0, step - 3); // el JSON empieza a extraerse al confirmar items
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col gap-3 min-h-[340px]">
        <div className="flex items-baseline justify-between mb-1">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase">Pedido · WhatsApp</p>
          <span className="font-mono text-[10px] text-[var(--accent)]">en vivo</span>
        </div>
        {AXON_CHAT.map((m, i) => (
          <ChatBubble key={i} from={m.from} name="AXON" visible={i <= step}>{m.text}</ChatBubble>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-white/[0.07] bg-black/40 p-5 flex-1">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-3">Panel del administrador · JSON extraído</p>
          <pre className="font-mono text-[11px] md:text-[12px] leading-5 text-white/55 overflow-hidden">
{AXON_JSON.map((l, i) => (
  <div key={i} className={"transition-all duration-500 " + (i < jsonShown ? "opacity-100" : "opacity-10")}>
    {i < jsonShown ? l : "·"}
  </div>
))}
          </pre>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["Pedidos hoy", "312"], ["Respuesta", "0.9 s"], ["Ticket prom.", "$31k"]].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/[0.07] bg-black/30 p-4">
              <p className="font-mono text-[9px] tracking-[0.15em] text-white/35 uppercase mb-1">{k}</p>
              <p className="text-lg font-medium text-white/90 tabular-nums">{v}</p>
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] text-white/30 px-1">axon.orders · WebSocket · 0 errores</p>
      </div>
    </div>
  );
}

/* ---------- MENTOR IA ---------- */

const MENTOR_CHAT = [
  { from: "user", text: "¡Hola! Soy nueva, ¿cuándo me pagan?" },
  { from: "bot", text: "¡Bienvenida, Sofía! Los pagos son los días 15 y 30 de cada mes — tu primer pago llega el 30. Cualquier duda, aquí estoy." },
  { from: "user", text: "¿Y dónde veo el organigrama?" },
  { from: "bot", text: "En la intranet → Cultura → Equipo. Tú reportas a Mateo, director de Diseño. Te paso el enlace directo." },
  { from: "bot", text: "Por cierto: solo te falta subir el contrato firmado. PDF o foto clara, máx 10 MB. ¡Sin afán!" },
];

const MENTOR_DOCS = [
  { doc: "DNI", at: 0 },
  { doc: "Certificación bancaria", at: 2 },
  { doc: "Contrato firmado", at: 5 },
  { doc: "Comprobante de domicilio", at: 99 },
];

function MentorSim() {
  const step = useCycle(7, 1700);
  const loaded = MENTOR_DOCS.filter((d) => step >= d.at).length;
  return (
    <div className="grid md:grid-cols-[1fr_280px] gap-6">
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col gap-3 min-h-[320px]">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-1">Intranet · Widget de onboarding</p>
        {MENTOR_CHAT.map((m, i) => (
          <ChatBubble key={i} from={m.from} name="MENTOR IA" visible={i <= step}>{m.text}</ChatBubble>
        ))}
      </div>
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-4">Documentos de ingreso</p>
        <ul className="flex flex-col gap-3">
          {MENTOR_DOCS.map(({ doc, at }) => {
            const ok = step >= at;
            const validating = !ok && step === at - 1;
            return (
              <li key={doc} className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <span className={"w-5 h-5 shrink-0 rounded-full grid place-items-center text-[10px] font-mono transition-all duration-700 " +
                  (ok ? "bg-[var(--accent)] text-black" : "border border-white/20 text-transparent")}>✓</span>
                <div className="min-w-0">
                  <p className="text-sm text-white/75 truncate">{doc}</p>
                  <p className={"font-mono text-[10px] transition-colors duration-500 " + (ok ? "text-[var(--accent)]" : "text-white/30")}>
                    {ok ? "Cargado" : validating ? "Validando…" : "Pendiente"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto pt-5">
          <div className="h-1 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-[var(--accent)] transition-all duration-700" style={{ width: (loaded / MENTOR_DOCS.length) * 100 + "%" }}></div>
          </div>
          <p className="mt-2 font-mono text-[10px] text-white/30">{loaded}/{MENTOR_DOCS.length} completados · tenant aislado</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- BARBER IA ---------- */

const BARBER_SLOTS = ["09:00", "10:00", "11:00", "12:00", "15:00", "16:00", "17:00", "18:00"];
const BARBER_DAYS = ["LUN", "MAR", "MIÉ", "JUE", "VIE"];
const BARBER_BOOKED = [[0,1],[1,3],[2,0],[3,5],[4,2],[1,6],[3,1],[0,4]];

function BarberSim() {
  const step = useCycle(6, 1800);
  const targetDay = 2, targetSlot = 4; // MIÉ 15:00
  const booked = step >= 3;
  return (
    <div className="grid md:grid-cols-[1fr_280px] gap-6">
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-4">Agenda · Semana 24</p>
        <div className="grid grid-cols-[44px_repeat(5,1fr)] gap-1.5">
          <span></span>
          {BARBER_DAYS.map((d) => (
            <span key={d} className="font-mono text-[10px] text-white/40 text-center pb-1">{d}</span>
          ))}
          {BARBER_SLOTS.map((t, si) => (
            <React.Fragment key={t}>
              <span className="font-mono text-[10px] text-white/30 pr-1 self-center">{t}</span>
              {BARBER_DAYS.map((_, di) => {
                const isTaken = BARBER_BOOKED.some(([d, s]) => d === di && s === si);
                const isTarget = di === targetDay && si === targetSlot;
                return (
                  <span
                    key={di}
                    className={"h-6 rounded-md transition-all duration-700 " +
                      (isTarget && booked
                        ? "bg-[var(--accent)] shadow-[0_0_14px_var(--accent-glow)]"
                        : isTarget && step >= 1
                        ? "bg-white/10 ring-1 ring-[var(--accent)] animate-pulse"
                        : isTaken
                        ? "bg-white/[0.08]"
                        : "bg-white/[0.03]")}
                  ></span>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col gap-4">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase">Conversación</p>
        <div className={"rounded-lg bg-white/[0.06] px-4 py-3 text-sm text-white/75 self-start max-w-[95%] transition-all duration-700 " + (step >= 0 ? "opacity-100" : "opacity-0")}>
          “Quiero un corte el miércoles por la tarde”
        </div>
        <div className={"rounded-lg border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-3 text-sm text-white/80 self-end max-w-[95%] transition-all duration-700 " + (step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")}>
          Tengo el miércoles 15:00 con Andrés. ¿Te lo reservo?
        </div>
        <div className={"rounded-lg bg-white/[0.06] px-4 py-3 text-sm text-white/75 self-start transition-all duration-700 " + (step >= 3 ? "opacity-100" : "opacity-0")}>
          “Dale 👍”
        </div>
        <div className={"mt-auto rounded-lg border border-white/10 px-4 py-3 transition-all duration-700 " + (step >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")}>
          <p className="font-mono text-[10px] text-[var(--accent)] mb-1">{"✓"} CITA CONFIRMADA</p>
          <p className="text-sm text-white/70">Mié · 15:00 · Corte clásico · Andrés</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- CORTEX ---------- */

const CORTEX_CHAT = [
  { from: "user", text: "Mi factura de mayo llegó duplicada, ¿qué hago?" },
  { from: "bot", text: "Lo verifico ahora mismo... Detecté el cargo duplicado del 12/05. Ya inicié el reembolso: llega en 48h." },
  { from: "user", text: "¿Me llega comprobante?" },
  { from: "bot", text: "Sí — te lo acabo de enviar por correo, junto al número de caso #88412." },
];

function CortexSim() {
  const step = useCycle(CORTEX_CHAT.length + 2, 1900);
  const resolved = 1284 + Math.min(step, 5) * 3;
  return (
    <div className="grid md:grid-cols-[1fr_240px] gap-6">
      <div className="rounded-xl border border-white/[0.07] bg-black/30 p-5 flex flex-col gap-3 min-h-[320px]">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase mb-1">Soporte · Caso #88412</p>
        {CORTEX_CHAT.map((m, i) => (
          <div
            key={i}
            className={"px-4 py-3 rounded-lg text-sm max-w-[88%] transition-all duration-700 " +
              (i <= step ? "opacity-100 translate-y-0 " : "opacity-0 translate-y-2 ") +
              (m.from === "bot"
                ? "self-end border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-white/85"
                : "self-start bg-white/[0.06] text-white/70")}
          >
            {m.from === "bot" && <span className="block font-mono text-[9px] tracking-[0.2em] text-[var(--accent)] mb-1">CORTEX</span>}
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {[
          ["Tickets resueltos hoy", String(resolved)],
          ["Tiempo medio de respuesta", "1.4 s"],
          ["Satisfacción", "98.2%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/[0.07] bg-black/30 p-5">
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase mb-2">{k}</p>
            <p className="text-2xl font-medium text-white/90 tabular-nums">{v}</p>
          </div>
        ))}
        <p className="font-mono text-[11px] text-white/30 px-1">cortex.support · 24/7 · sin colas</p>
      </div>
    </div>
  );
}

Object.assign(window, { SimWindow, MagnusSim, AxonSim, BarberSim, CortexSim, MentorSim });

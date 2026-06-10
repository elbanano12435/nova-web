// NOVA — Contenido detallado por agente: Impacto Real + Bajo el Capó (acordeones) + Confianza/FAQ
const { useState: useDetState } = React;

/* ---------- datos ---------- */

const AGENT_DETAILS = {
  magnus: {
    lead: "Tu copiloto total: vive en tu computador, ejecuta tareas, organiza tu agenda y automatiza tu vida diaria mientras tú te concentras en lo importante.",
  },
  cortex: {
    lead: "Soporte masivo multi-canal con respuestas precisas basadas en la documentación real de tu empresa. Sin colas, sin horarios, sin respuestas inventadas.",
  },
  axon: {
    impact: [
      ["Cero pedidos perdidos", "Responde al instante, 24/7 — incluso domingo a medianoche o en el pico de demanda."],
      ["Menos errores, más caja", "Precios exactos, sin descuentos improvisados ni platos que no existen. El administrador aprueba cada cambio."],
      ["Equipo enfocado en la cocina", "El domiciliario ve su ruta, la cocina ve el pedido y el dueño ve las métricas — en un panel web en tiempo real."],
      ["Análisis mensual con IA", "Informe ejecutivo automático: platos más vendidos, picos de demanda y acciones concretas para el mes siguiente."],
      ["Clientes que regresan", "Encuesta de satisfacción de 1 mensaje tras cada entrega, con alerta inmediata al administrador si el puntaje es bajo."],
    ],
    hood: [
      ["Cerebro dual con redundancia automática",
       "El motor principal corre sobre Groq (inferencia ultrarrápida, respuestas en menos de 1 segundo). Si hay caída o límite de tasa, el sistema conmuta en tiempo real a Gemini de Google — el cliente nunca percibe la interrupción."],
      ["Prompt engineering con identidad del restaurante",
       "Cada restaurante tiene su propio system prompt compilado dinámicamente: menú actualizado, horarios, zona de domicilios, personalidad del bot y mensaje de bienvenida. El modelo opera siempre con el contexto completo del negocio."],
      ["Comprensión de lenguaje natural colombiano",
       "Interpreta jerga local sin fricción: «sísas» como confirmación, «nombe» como negación, «100k» como $100.000, «tramacuda» como el ítem más grande del menú."],
      ["Captura estructurada y multi-tenant",
       "Cada pedido confirmado se extrae como un bloque JSON estructurado que viaja por WebSockets al panel del administrador y al domiciliario. Una sola plataforma atiende múltiples restaurantes con aislamiento total de datos."],
    ],
  },
  barber: {
    impact: [
      ["Llena la agenda 24/7", "Capta clientes de noche o fin de semana, agendando a diez personas en paralelo, sin «espera que ya te confirmo»."],
      ["Mata los «no-shows»", "Recordatorios automáticos por WhatsApp antes de cada cita; si cancelan, el hueco se reabre solo para que entre otro."],
      ["Devuélvele horas a tu día", "El bot absorbe toda la coordinación de horarios, barberos y servicios. Tú cortas; él agenda."],
      ["Cliente nuevo, cliente de siempre", "Recuerda preferencias, dirige a cada cliente a su barbero de confianza y agenda en 20 segundos."],
      ["Vende más en cada reserva", "Ofrece el combo correcto («¿le sumamos arreglo de barba?») en el momento exacto de decidir."],
      ["Cero errores de agenda", "Sin dobles reservas ni choques entre barberos: la agenda es una sola fuente de verdad."],
    ],
    hood: [
      ["El flujo de una reserva, paso a paso",
       "Escucha en lenguaje natural («quiero un corte mañana con Carlos»), consulta la disponibilidad real, ofrece solo horas que existen, recoge los datos que faltan de a uno — sin formularios —, revalida el hueco en el último milisegundo y avisa al cliente y al dueño."],
      ["El motor de disponibilidad (la joya)",
       "Cruza en milisegundos el horario de atención, la duración real del servicio (un corte+barba no cabe donde solo cabe un corte), las citas ya tomadas y los bloqueos de descansos — calculado por barbero, de forma independiente."],
      ["«La IA propone, el sistema decide»",
       "La IA nunca escribe sola en la agenda: un motor de reglas inflexible revalida cada hueco en el instante de guardarlo. Dos personas no pueden quedarse con la misma hora aunque escriban en el mismo segundo."],
      ["Automatización total",
       "Recordatorios autónomos 24/7 en segundo plano; cancelar o reagendar ocurre en la misma conversación y el hueco se reabre al instante, con protección anti-duplicados."],
      ["Panel del dueño y arquitectura",
       "Control total desde tu propio WhatsApp: ver la agenda, cancelar citas, agregar barberos, actualizar servicios (hasta con un Excel) y recibir reportes. Plataforma multi-barbería con aislamiento total entre locales."],
    ],
  },
  mentor: {
    impact: [
      ["Orden en los primeros 30 días", "Responde al instante las 10.000 preguntas repetitivas de cultura, pagos y logística («¿Cuándo me pagan?», «¿Dónde está el organigrama?»)."],
      ["Deriva con empatía", "Detecta casos emocionales o salariales y conecta con el equipo humano de RR.HH. sin sonar rígido ni burocrático."],
      ["Retorno tangible", "Libera 5–8 horas semanales a RR.HH., reduce errores administrativos, triplica la retención del primer mes y acelera la productividad 5–7 días."],
    ],
    hood: [
      ["Arquitectura en 3 capas",
       "Capa 1: identidad invariable del bot + conocimiento específico del tenant (cultura, políticas, org chart). Capa 2: orquestación — validación de canales activos y memoria de conversación por usuario. Capa 3: canales — web chat incrustado en tu intranet y WhatsApp vía Meta Cloud API, integrados en una sola conversación."],
      ["El flujo de una respuesta",
       "Valida canal y usuario, carga la base de conocimiento del tenant, inyecta el checklist de documentos como contexto vivo y consulta el modelo con temperatura baja (0.6): preciso, no creativo. Con una base de conocimiento cerrada y validada, no inventa salarios, fechas ni políticas."],
      ["Casos especiales y seguridad",
       "Lenguaje emocional → empatía genuina y derivación a RR.HH. Fuera de alcance (poemas, clima) → declina con amabilidad. Detecta el idioma y responde en el mismo. Valida archivos (PDF/JPG, máx 10 MB) y guarda documentos sensibles con nombre ofuscado, aislados por tenant."],
    ],
  },
};

const NOVA_FAQ = [
  ["¿Qué pasa si dos clientes reservan a la vez?",
   "No pueden quedarse con la misma hora: el hueco se valida en el instante exacto de escribirlo en la agenda, no antes. Si el primero lo toma, al segundo se le ofrece la siguiente opción real."],
  ["¿Puede inventar datos, precios u horarios?",
   "No. Cada agente opera solo sobre catálogos, agendas y bases de conocimiento reales del negocio, y un motor de reglas revalida todo antes de confirmar."],
  ["¿Qué pasa si escriben con faltas de ortografía o jerga?",
   "La IA interpreta lenguaje natural aunque venga desordenado, con errores o en jerga local. Si falta un dato, pregunta únicamente ese — nunca un formulario."],
  ["¿Requiere instalación?",
   "No. Todo ocurre en WhatsApp o en un widget web incrustado. Tampoco para el dueño: el panel vive en el navegador y el control diario, en su propio WhatsApp."],
];

/* ---------- componentes ---------- */

function Accordion({ title, children, defaultOpen }) {
  const [open, setOpen] = useDetState(!!defaultOpen);
  return (
    <div className="border border-white/[0.08] rounded-xl bg-white/[0.02] overflow-hidden transition-colors hover:border-white/15">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left outline-none group"
      >
        <span className={"text-sm md:text-base font-medium transition-colors " + (open ? "text-[var(--accent)]" : "text-white/80 group-hover:text-white")}>{title}</span>
        <span className={"font-mono text-lg leading-none shrink-0 transition-transform duration-300 " + (open ? "rotate-45 text-[var(--accent)]" : "text-white/30")}>+</span>
      </button>
      <div className={"grid transition-all duration-400 ease-out " + (open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-sm leading-relaxed text-white/50">{children}</div>
        </div>
      </div>
    </div>
  );
}

function AgentDetails({ agentId }) {
  const d = AGENT_DETAILS[agentId];
  if (!d) return null;
  if (d.lead) {
    return (
      <p className="mt-10 max-w-2xl text-base md:text-lg text-white/45 leading-relaxed">{d.lead}</p>
    );
  }
  return (
    <div className="mt-14 flex flex-col gap-14">
      <div>
        <p className="font-mono text-[11px] tracking-[0.4em] text-[var(--accent)] uppercase mb-6">Impacto real</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {d.impact.map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h4 className="text-white/90 font-medium mb-2">{title}</h4>
              <p className="text-sm text-white/45 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-[0.4em] text-[var(--accent)] uppercase mb-6">Bajo el capó</p>
        <div className="flex flex-col gap-3 max-w-3xl">
          {d.hood.map(([title, body], i) => (
            <Accordion key={title} title={title} defaultOpen={i === 0}>{body}</Accordion>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustSection() {
  return (
    <section data-screen-label="Confianza y FAQ" className="relative max-w-6xl mx-auto px-6 pb-32">
      <p className="font-mono text-[11px] tracking-[0.4em] text-[var(--accent)] uppercase mb-4">03 · Garantía</p>
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="relative rounded-2xl border border-[var(--accent)]/25 bg-white/[0.02] p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.12]" style={{ background: "radial-gradient(ellipse 80% 60% at 20% 0%, var(--accent), transparent 70%)" }}></div>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white leading-tight mb-5">
            «La IA propone,<br></br>el <span className="text-glow">sistema</span> decide.»
          </h2>
          <p className="text-white/50 leading-relaxed max-w-md">
            En todo el ecosistema NOVA, la conversación es flexible pero los datos son inflexibles:
            la IA nunca escribe sola en agendas ni inventarios. Un motor de reglas revalida cada
            operación en el instante de ejecutarla. Cero errores de agenda. Cero inventos.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase mb-2 px-1">Para los que preguntan más</p>
          {NOVA_FAQ.map(([q, a]) => (
            <Accordion key={q} title={q}>{a}</Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { AgentDetails, TrustSection, Accordion });

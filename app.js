const PROFILE = {
  name: "blin404.net",
  bio: "Proyectos con agentes de IA, escenarios en n8n y Make y enlaces a mis perfiles — todo reunido en un solo lugar para consultar.",
  siteUrl: "https://blin404.net",
  // Añade url real y cambia configured: true para publicar cada perfil.
  socials: [
    {
      label: "GitHub",
      handle: "@bliN404",
      short: "GH",
      bg: "#24292e",
      url: "https://github.com/bliN404",
      configured: true,
    },
    {
      label: "X / Twitter",
      handle: "",
      short: "X",
      bg: "#111111",
      url: "",
      configured: false,
    },
    {
      label: "LinkedIn",
      handle: "",
      short: "in",
      bg: "#0a66c2",
      url: "",
      configured: false,
    },
    {
      label: "YouTube",
      handle: "",
      short: "YT",
      bg: "#ff0033",
      url: "",
      configured: false,
    },
    {
      label: "Instagram",
      handle: "",
      short: "IG",
      bg: "linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",
      url: "",
      configured: false,
    },
    {
      label: "Telegram",
      handle: "",
      short: "TG",
      bg: "#229ed9",
      url: "",
      configured: false,
    },
  ],
  featured: [
    {
      category: "n8n",
      title: "Escenarios en n8n",
      desc: "AI Agent con memoria en Telegram, scoring de leads, pipeline RAG en Drive y clasificadores.",
      targetCat: "n8n",
      sampleId: "n8n-ai-agent-memoria",
    },
    {
      category: "make",
      title: "Escenarios en Make",
      desc: "Routers de formularios, OCR de facturas, fábrica social en Notion y onboarding con Stripe.",
      targetCat: "make",
      sampleId: "make-formularios-router",
    },
    {
      category: "agentes",
      title: "Agentes de IA",
      desc: "Soporte con RAG, investigador diario, herramientas MCP, voz y sistemas multi-agente.",
      targetCat: "agentes",
      sampleId: "agente-rag-soporte",
    },
    {
      category: "otras",
      title: "Otras rutas y código",
      desc: "Zapier, Dify / Flowise y proyectos a medida en TypeScript o Python.",
      targetCat: "otras",
      sampleId: "otras-codigo-propio",
    },
  ],
};

const CATEGORY_LABELS = {
  agentes: "Agentes de IA",
  n8n: "n8n",
  make: "Make",
  otras: "Otras rutas",
};

const CATEGORY_SHORT = {
  agentes: "IA",
  n8n: "n8n",
  make: "Mk",
  otras: "<>",
};

const LEVEL_LABELS = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

const VIEW_TITLES = {
  todas: ["Todas las arquitecturas", "Explora agentes de IA, escenarios en n8n, Make y otras rutas. Pulsa cualquiera para ver su ficha en el inspector."],
  agentes: ["Agentes de IA", "Patrones para diseñar asistentes con RAG, herramientas, memoria, voz o equipos multi-agente."],
  n8n: ["Escenarios en n8n", "Flujos técnicos con nodo AI Agent, webhooks, Gmail, Google Drive y bases vectoriales."],
  make: ["Escenarios en Make", "Automatizaciones visuales en nube con routers, OCR de facturas, Notion y Stripe."],
  otras: ["Otras rutas", "Alternativas como Zapier, Dify / Flowise o código propio cuando necesitas otro equilibrio."],
};

const OPTIONS = [
  {
    id: "agente-rag-soporte",
    category: "agentes",
    level: "intermedio",
    title: "Agente de soporte con RAG",
    summary: "Responde dudas buscando únicamente en tus PDFs, guías o base de conocimiento, citando la fuente.",
    cost: "API + vectorial gratis",
    time: "45–90 min",
    tags: ["RAG", "PDF", "Citas", "Soporte"],
    steps: [
      { kind: "Entrada", name: "Chat / Web / Email", desc: "Pregunta del usuario" },
      { kind: "Búsqueda", name: "Recuperación semántica", desc: "Encuentra fragmentos relevantes" },
      { kind: "Agente IA", name: "LLM con instrucciones", desc: "Redacta citando la sección exacta" },
      { kind: "Salida", name: "Respuesta o escalado", desc: "Si no hay datos, deriva a humano" },
    ],
    requirements: [
      "Documentos limpios (PDF, Markdown o Notion)",
      "Modelo de embeddings + base vectorial (Qdrant o Supabase pgvector)",
      "Clave de API de un modelo LLM (Gemini, OpenAI, Anthropic)",
    ],
    idealFor: [
      "Manuales internos o FAQs que cambian con frecuencia",
      "Asistentes documentales que no deben inventar datos",
      "Reducir preguntas repetitivas en soporte",
    ],
    snippetTitle: "Prompt de sistema",
    snippet: `Eres un asistente de soporte técnico.
1. Responde SOLO con los fragmentos recuperados.
2. Si el dato no aparece, deriva la consulta a soporte.
3. Cita siempre el título o sección usada.`,
    note: "Divide los documentos en bloques de ~500–800 tokens con un pequeño solapamiento para mejorar la precisión.",
  },
  {
    id: "agente-investigador",
    category: "agentes",
    level: "principiante",
    title: "Agente investigador diario",
    summary: "Revisa noticias o fuentes cada mañana, elimina ruido y envía un boletín corto con enlaces.",
    cost: "Céntimos / día",
    time: "20–30 min",
    tags: ["Web", "Resumen", "Telegram", "Newsletter"],
    steps: [
      { kind: "Trigger", name: "Cron 08:00", desc: "Ejecución automática" },
      { kind: "Fuentes", name: "RSS + búsqueda web", desc: "Recopila artículos recientes" },
      { kind: "Agente IA", name: "Síntesis y filtrado", desc: "Quita duplicados y prioriza" },
      { kind: "Entrega", name: "Email o Telegram", desc: "Informe con 5 puntos clave" },
    ],
    requirements: [
      "Lista de 3–10 fuentes RSS o temas concretos",
      "Modelo LLM rápido y económico",
      "Canal de entrega (Telegram Bot, Slack o correo)",
    ],
    idealFor: [
      "Seguir competencia, IA o novedades de tu sector",
      "Preparar borradores de boletín semanal",
      "Primera prueba sencilla con resultados visibles",
    ],
    snippetTitle: "Salida JSON",
    snippet: `{
  "fecha": "2027-01-01",
  "resumen": "Tres hallazgos clave...",
  "noticias": [
    { "titulo": "Ejemplo", "impacto": "1 frase", "url": "https://..." }
  ]
}`,
    note: "Pide salida en JSON estructurado para formatear el correo o mensaje sin errores.",
  },
  {
    id: "agente-herramientas-mcp",
    category: "agentes",
    level: "intermedio",
    title: "Agente con herramientas y MCP",
    summary: "Consulta calendario, crea tareas, lee correos y ejecuta acciones reales mediante Function Calling o MCP.",
    cost: "Solo consumo de API",
    time: "60 min",
    tags: ["MCP", "Tool Calling", "Calendario"],
    steps: [
      { kind: "Entrada", name: "Mensaje natural", desc: "«Agéndame llamada el martes»" },
      { kind: "Decisión", name: "Elige herramienta", desc: "El LLM selecciona la función" },
      { kind: "Ejecución", name: "API / MCP Server", desc: "Consulta huecos y prepara borrador" },
      { kind: "Control", name: "Confirmación humana", desc: "Antes de enviar o borrar nada" },
    ],
    requirements: [
      "Herramientas con esquema JSON claro de parámetros",
      "Permisos OAuth mínimos",
      "Confirmación previa para escrituras",
    ],
    idealFor: [
      "Asistentes personales o ejecutivos",
      "Conectar IA a CRM, GitHub, Drive o bases de datos",
      "Flujos que cambian según la intención del usuario",
    ],
    snippetTitle: "Definición de tool",
    snippet: `{
  "name": "crear_borrador_reunion",
  "description": "Propone reunión sin enviar invitación aún.",
  "parameters": { "titulo": "string", "fecha_iso": "string" }
}`,
    note: "En acciones críticas (enviar emails, borrar datos, pagos), exige siempre confirmación humana.",
  },
  {
    id: "agente-multiagente",
    category: "agentes",
    level: "avanzado",
    title: "Equipo multi-agente",
    summary: "Reparte una tarea compleja entre especialistas: investigador, redactor y revisor bajo un coordinador.",
    cost: "Mayor consumo API",
    time: "2–4 h",
    tags: ["Multi-agente", "LangGraph", "CrewAI"],
    steps: [
      { kind: "Coordinador", name: "Planificador", desc: "Divide el objetivo en subtareas" },
      { kind: "Agente A", name: "Investigador", desc: "Reúne datos y referencias" },
      { kind: "Agente B", name: "Redactor", desc: "Construye el entregable" },
      { kind: "Agente C", name: "Revisor", desc: "Valida criterios y pide ajustes" },
    ],
    requirements: [
      "Framework con estado y trazabilidad",
      "Límite máximo de iteraciones",
      "Checklist claro para el agente revisor",
    ],
    idealFor: [
      "Informes extensos con verificación de fuentes",
      "Auditorías de contenido o código en fases",
      "Procesos donde un solo prompt no basta",
    ],
    snippetTitle: "Bucle de orquestación",
    snippet: `para intento en 1..2:
  fuentes = investigador(tema)
  borrador = redactor(tema, fuentes)
  si revisor(borrador).ok: salir`,
    note: "Antes de montar 4 agentes, comprueba si un solo flujo secuencial resuelve el 90% del problema.",
  },
  {
    id: "agente-voz",
    category: "agentes",
    level: "avanzado",
    title: "Agente de voz en tiempo real",
    summary: "Atiende llamadas o conversaciones por voz con baja latencia y registra citas o incidencias.",
    cost: "Por minuto + API",
    time: "2–3 h",
    tags: ["Voz", "Live API", "Reservas"],
    steps: [
      { kind: "Audio", name: "WebRTC / Telefonía", desc: "Captura voz del cliente" },
      { kind: "Live API", name: "Audio bidireccional", desc: "Responde con naturalidad" },
      { kind: "Tool", name: "API de reservas", desc: "Consulta agenda en vivo" },
      { kind: "Cierre", name: "Resumen + CRM", desc: "Guarda transcripción y tarea" },
    ],
    requirements: [
      "API de audio en tiempo real (Gemini Live u otra)",
      "Reglas para interrupciones",
      "Aviso de atención automatizada",
    ],
    idealFor: [
      "Recepción telefónica fuera de horario",
      "Cualificación inicial de citas o reservas",
      "Prototipos de asistentes de voz web",
    ],
    snippetTitle: "Reglas de voz",
    snippet: `- Frases cortas (1–2 líneas).
- Confirma nombre, día y hora antes de reservar.
- Si piden humano, transfiere o registra llamada.`,
    note: "Las respuestas largas funcionan mal por voz: instruye al agente para ir al grano.",
  },
  {
    id: "agente-extractor",
    category: "agentes",
    level: "principiante",
    title: "Extractor a JSON",
    summary: "Convierte correos, formularios, tickets o PDFs en filas limpias listas para tu hoja o base de datos.",
    cost: "Muy bajo",
    time: "15–25 min",
    tags: ["JSON", "OCR", "Clasificación"],
    steps: [
      { kind: "Entrada", name: "Email / PDF / Ticket", desc: "Texto sin estructurar" },
      { kind: "Agente IA", name: "Extracción tipada", desc: "Devuelve JSON validado" },
      { kind: "Validación", name: "Chequeo de campos", desc: "Revisa totales y fechas" },
      { kind: "Destino", name: "Sheets / Airtable", desc: "Fila limpia y etiquetada" },
    ],
    requirements: [
      "Esquema JSON fijo",
      "Modelo con structured outputs",
      "Ruta manual para casos dudosos",
    ],
    idealFor: [
      "Clasificar tickets por urgencia",
      "Extraer datos de facturas o presupuestos",
      "El punto de entrada más rentable",
    ],
    snippetTitle: "Esquema ejemplo",
    snippet: `{
  "categoria": "facturacion | soporte | ventas",
  "prioridad": "alta | media | baja",
  "resumen": "1 frase clara"
}`,
    note: "Usa structured outputs para impedir texto extra fuera del JSON.",
  },
  {
    id: "n8n-ai-agent-memoria",
    category: "n8n",
    level: "intermedio",
    title: "AI Agent con memoria y tools",
    summary: "Conecta Telegram o Webhook al nodo AI Agent de n8n con memoria por usuario y herramientas propias.",
    cost: "Gratis autoalojado",
    time: "30–45 min",
    tags: ["AI Agent", "Telegram", "Memoria"],
    steps: [
      { kind: "Trigger", name: "Telegram Trigger", desc: "Recibe mensaje y chat_id" },
      { kind: "AI Agent", name: "Nodo AI Agent", desc: "LLM + Window Buffer Memory" },
      { kind: "Tools", name: "HTTP / Sheets", desc: "Consulta datos bajo demanda" },
      { kind: "Respuesta", name: "Send Message", desc: "Responde en el mismo hilo" },
    ],
    requirements: [
      "n8n (Cloud o Docker local) con nodos LangChain",
      "Bot de Telegram o Chat Trigger",
      "sessionId único por usuario",
    ],
    idealFor: [
      "Aprender cómo opera un agente dentro de n8n",
      "Bots internos para consultar hojas o APIs",
      "Probar herramientas sin backend aparte",
    ],
    snippetTitle: "Esqueleto de nodos",
    snippet: `{
  "workflow": "agente-telegram-memoria",
  "memoryKey": "={{ $json.message.chat.id }}",
  "nodes": ["Telegram Trigger", "AI Agent", "Buffer Memory", "HTTP Tool"]
}`,
    note: "Usa siempre un sessionId único (como chat.id) para no mezclar conversaciones.",
  },
  {
    id: "n8n-leads-crm",
    category: "n8n",
    level: "principiante",
    title: "Scoring y alerta de leads",
    summary: "Recoge un formulario web, puntúa intención con IA, crea ficha en CRM y avisa en Slack.",
    cost: "Gratis autoalojado",
    time: "25 min",
    tags: ["Webhook", "CRM", "Slack"],
    steps: [
      { kind: "Trigger", name: "Webhook POST", desc: "Datos del formulario web" },
      { kind: "IA", name: "Scoring + resumen", desc: "Frío / tibio / caliente" },
      { kind: "IF", name: "Prioridad", desc: "Separa leads urgentes" },
      { kind: "Acción", name: "CRM + Slack", desc: "Crea ficha y notifica" },
    ],
    requirements: [
      "Formulario capaz de enviar un Webhook",
      "CRM o tabla (Airtable, Notion, HubSpot, Sheets)",
      "Webhook de Slack o Telegram",
    ],
    idealFor: [
      "Webs corporativas y captación",
      "No perder consultas importantes",
      "Responder antes a leads cualificados",
    ],
    snippetTitle: "Payload Webhook",
    snippet: `{
  "nombre": "Lucía Martín",
  "email": "lucia@empresa.es",
  "mensaje": "Queremos automatizar atención al cliente."
}`,
    note: "Añade un Error Trigger para enterarte si cae el CRM o caduca una credencial.",
  },
  {
    id: "n8n-rag-drive",
    category: "n8n",
    level: "intermedio",
    title: "Pipeline RAG: Drive → Vector DB",
    summary: "Detecta archivos nuevos en Drive, extrae texto, genera embeddings e indexa en Qdrant o Supabase.",
    cost: "Gratis en capa free",
    time: "45 min",
    tags: ["RAG", "Drive", "Supabase"],
    steps: [
      { kind: "Trigger", name: "Google Drive Trigger", desc: "Archivo nuevo o editado" },
      { kind: "Lectura", name: "Download + Extract", desc: "Texto de PDF o Docs" },
      { kind: "Chunking", name: "Text Splitter", desc: "Divide en bloques" },
      { kind: "Vector DB", name: "Insert Embeddings", desc: "Qdrant o Supabase" },
    ],
    requirements: [
      "OAuth de Google Drive",
      "Base vectorial (Supabase pgvector o Qdrant)",
      "Modelo de embeddings compatible",
    ],
    idealFor: [
      "Mantener actualizado un chatbot documental",
      "Indexar contratos, manuales o SOPs",
      "Alimentar al AI Agent de n8n",
    ],
    snippetTitle: "Metadatos recomendados",
    snippet: `{
  "file_id": "drive_123abc",
  "titulo": "Manual-2027.pdf",
  "carpeta": "Operaciones"
}`,
    note: "Guardar el file_id permite borrar fragmentos antiguos antes de reindexar.",
  },
  {
    id: "n8n-gmail-borradores",
    category: "n8n",
    level: "principiante",
    title: "Clasificador Gmail y borradores",
    summary: "Etiqueta correos entrantes y redacta un borrador de respuesta listo para revisar antes de enviar.",
    cost: "Muy bajo",
    time: "25 min",
    tags: ["Gmail", "Borradores", "Email"],
    steps: [
      { kind: "Trigger", name: "Gmail Trigger", desc: "Cada correo entrante" },
      { kind: "Filtro", name: "Sin newsletters", desc: "Ahorra tokens y ruido" },
      { kind: "IA", name: "Clasifica y redacta", desc: "Etiqueta y respuesta" },
      { kind: "Acción", name: "Label + Draft", desc: "Nunca envía sin revisión" },
    ],
    requirements: [
      "Cuenta Gmail o IMAP/SMTP",
      "Reglas de tono y firma",
      "Etiquetas creadas en el buzón",
    ],
    idealFor: [
      "Bandejas info@ o hola@",
      "Empezar con revisión humana",
      "Validar prompts en casos reales",
    ],
    snippetTitle: "Regla de seguridad",
    snippet: `Crear SIEMPRE como borrador (Draft), nunca envío directo,
mientras validas 30–50 correos reales.`,
    note: "Filtra correos automáticos y de tu propio dominio para evitar bucles.",
  },
  {
    id: "n8n-contenido-multicanal",
    category: "n8n",
    level: "intermedio",
    title: "RSS / YouTube → borradores",
    summary: "Detecta publicaciones nuevas, resume ideas y crea borradores para LinkedIn, X y newsletter en Notion.",
    cost: "Bajo",
    time: "40 min",
    tags: ["RSS", "YouTube", "Notion"],
    steps: [
      { kind: "Trigger", name: "RSS / Schedule", desc: "Revisa cada 6 h" },
      { kind: "Dedupe", name: "Comprueba ID", desc: "Evita duplicados" },
      { kind: "IA", name: "Adapta formatos", desc: "Post, hilo y resumen" },
      { kind: "Salida", name: "Cola en Notion", desc: "Listo para revisar" },
    ],
    requirements: [
      "Feeds RSS o canal de YouTube",
      "Base en Notion o Airtable",
      "2 ejemplos reales de tu estilo",
    ],
    idealFor: [
      "Curación semanal de noticias",
      "Creadores y marcas personales",
      "Evitar copiar y pegar",
    ],
    snippetTitle: "Campos editoriales",
    snippet: `Titulo | Fuente_URL | Estado | LinkedIn | X_Hilo | Newsletter`,
    note: "Incluye ejemplos propios (few-shot) en el prompt para sonar natural.",
  },
  {
    id: "make-formularios-router",
    category: "make",
    level: "principiante",
    title: "Formularios + Router IA",
    summary: "Recoge un formulario, la IA clasifica intención y un Router divide el flujo por departamento.",
    cost: "Plan gratis Make*",
    time: "20 min",
    tags: ["Router", "Typeform", "Sheets"],
    steps: [
      { kind: "Trigger", name: "Watch Responses", desc: "Tally, Typeform o Webflow" },
      { kind: "IA", name: "Clasifica y redacta", desc: "Ruta y tono" },
      { kind: "Router", name: "Filtros por rama", desc: "Ventas / Soporte / General" },
      { kind: "Acción", name: "Sheets + Email", desc: "Registra y responde" },
    ],
    requirements: [
      "Cuenta gratuita de Make",
      "Formulario (Tally, Typeform o Webhook)",
      "Google Sheets y correo",
    ],
    idealFor: [
      "Primera prueba visual sin Docker",
      "Negocios locales y consultores",
      "Aprender routers en Make",
    ],
    snippetTitle: "Rutas del Router",
    snippet: `ventas   -> Oportunidad + link de agenda
soporte  -> Ticket + confirmación
otras    -> Registro en Sheets + aviso`,
    note: "*Revisa los límites vigentes de operaciones/créditos en tu plan de Make.",
  },
  {
    id: "make-facturas-ocr",
    category: "make",
    level: "intermedio",
    title: "Facturas y gastos con OCR",
    summary: "Lee correos con PDF adjunto, extrae proveedor, IVA y total, archiva en Drive y anota el gasto.",
    cost: "Bajo según volumen",
    time: "40 min",
    tags: ["Facturas", "OCR", "Drive"],
    steps: [
      { kind: "Trigger", name: "Watch Emails", desc: "Filtra asunto y PDF" },
      { kind: "Iterador", name: "Iterate Attachments", desc: "Cada adjunto" },
      { kind: "IA / OCR", name: "Parse JSON", desc: "Proveedor, IVA y total" },
      { kind: "Archivo", name: "Drive + Sheets", desc: "Renombra y registra" },
    ],
    requirements: [
      "Buzón dedicado (ej.: facturas@blin404.net)",
      "Carpeta por año/mes en Drive",
      "Módulo Parse JSON",
    ],
    idealFor: [
      "Autónomos y pymes",
      "Evitar picar facturas manualmente",
      "Carpetas limpias para gestoría",
    ],
    snippetTitle: "Nombre automático",
    snippet: `{{fecha_YYYY-MM-DD}}_{{proveedor}}_{{total_eur}}EUR.pdf`,
    note: "Marca para revisión manual cuando base + IVA no cuadre con el total.",
  },
  {
    id: "make-fabrica-social",
    category: "make",
    level: "principiante",
    title: "Idea en Notion → posts",
    summary: "Cambias una tarjeta a «Generar» y Make prepara texto e imagen lista para revisar.",
    cost: "Make + API IA",
    time: "30 min",
    tags: ["Notion", "Airtable", "Social"],
    steps: [
      { kind: "Trigger", name: "Watch Database", desc: "Estado = «Generar»" },
      { kind: "IA Texto", name: "Genera copy", desc: "Gancho, cuerpo y CTA" },
      { kind: "IA Imagen", name: "Portada (opcional)", desc: "Borrador visual" },
      { kind: "Update", name: "Cambia estado", desc: "Pasa a «Revisar»" },
    ],
    requirements: [
      "Tablero en Notion o Airtable",
      "Guía breve de tono",
      "Revisión humana antes de publicar",
    ],
    idealFor: [
      "Equipos pequeños de marketing",
      "Flujos de texto + imagen",
      "Calendario editorial ordenado",
    ],
    snippetTitle: "Control anti-bucle",
    snippet: `Dispara solo con estado == "Generar" y actualiza
a "En proceso" / "Revisar" al terminar.`,
    note: "Controlar el estado ahorra ejecuciones duplicadas.",
  },
  {
    id: "make-onboarding-clientes",
    category: "make",
    level: "intermedio",
    title: "Onboarding tras pago",
    summary: "Al confirmarse un cobro en Stripe, crea carpeta Drive, envía bienvenida y avisa en Slack.",
    cost: "Plan básico Make",
    time: "35 min",
    tags: ["Stripe", "Onboarding", "Slack"],
    steps: [
      { kind: "Trigger", name: "Stripe Watch Events", desc: "checkout.session.completed" },
      { kind: "Carpetas", name: "Drive Create", desc: "Carpeta + plantilla" },
      { kind: "Email", name: "Bienvenida", desc: "Checklist inicial" },
      { kind: "Equipo", name: "Aviso Slack", desc: "Resumen de alta" },
    ],
    requirements: [
      "Stripe (puedes usar Test Mode)",
      "Plantilla en Google Drive",
      "Correo de bienvenida",
    ],
    idealFor: [
      "Agencias, cursos y suscripciones",
      "Probar webhooks en modo Test",
      "Eliminar tareas tras cada venta",
    ],
    snippetTitle: "Árbol de carpetas",
    snippet: `/Clientes/{{nombre_cliente}}/
  01_Contrato_y_Facturas
  02_Material
  03_Entregables`,
    note: "Valida siempre en Stripe Test Mode antes de pasar a producción.",
  },
  {
    id: "otras-zapier",
    category: "otras",
    level: "principiante",
    title: "Zapier: conexión rápida",
    summary: "La ruta más sencilla sin configuración técnica gracias al mayor catálogo de apps.",
    cost: "Freemium (sube rápido)",
    time: "10–15 min",
    tags: ["No-code", "Zaps", "Rápido"],
    steps: [
      { kind: "Trigger", name: "App disparadora", desc: "Miles de integraciones" },
      { kind: "Filtro / IA", name: "Filter o AI Step", desc: "Resume o filtra" },
      { kind: "Acción", name: "App destino", desc: "Crea registro o avisa" },
    ],
    requirements: [
      "Cuenta en Zapier",
      "Iniciar sesión OAuth en las apps",
    ],
    idealFor: [
      "Validar una idea en 10 minutos",
      "Apps raras sin soporte en otros sitios",
      "Equipos no técnicos",
    ],
    snippetTitle: "Cuándo migrar",
    snippet: `- Cuando muchos pasos disparan la factura.
- Cuando necesitas control total o servidor propio.`,
    note: "Excelente para validar rápido; compara costes antes de escalar.",
  },
  {
    id: "otras-dify-flowise",
    category: "otras",
    level: "intermedio",
    title: "Dify / Flowise (RAG visual)",
    summary: "Constructores dedicados a prompts, RAG, evaluación de respuestas y widgets de chat incrustables.",
    cost: "Open source / nube",
    time: "45 min",
    tags: ["Dify", "Flowise", "Chatbot"],
    steps: [
      { kind: "Conocimiento", name: "Dataset / RAG", desc: "Subes docs desde la UI" },
      { kind: "Flujo LLM", name: "Nodos y memoria", desc: "Encadenas prompts" },
      { kind: "Evaluación", name: "Logs y pruebas", desc: "Ajustas casos reales" },
      { kind: "Salida", name: "Widget / API", desc: "Incrustable en la web" },
    ],
    requirements: [
      "Instancia nube o Docker local",
      "Claves API del modelo LLM",
    ],
    idealFor: [
      "Prototipar chatbots RAG rápido",
      "Comparar prompts lado a lado",
      "Añadir un chat a blin404.net",
    ],
    snippetTitle: "Conexión desde la web",
    snippet: `blin404.net --[fetch POST]--> API de Dify / Flowise / n8n`,
    note: "n8n orquesta apps externas y Dify/Flowise gestiona el cerebro RAG.",
  },
  {
    id: "otras-codigo-propio",
    category: "otras",
    level: "avanzado",
    title: "Código propio (TS / Python)",
    summary: "Control absoluto, tests, versionado en Git y costes mínimos en Workers o Cloud Run.",
    cost: "Hosting mínimo + API",
    time: "2+ h",
    tags: ["TypeScript", "Python", "Workers"],
    steps: [
      { kind: "Entrada", name: "HTTP / Cron", desc: "Validación estricta" },
      { kind: "Lógica", name: "SDK + Tools", desc: "Bucle controlado" },
      { kind: "Calidad", name: "Tests y trazas", desc: "Verificación previa" },
      { kind: "Deploy", name: "Workers / Cloud Run", desc: "Escala con coste bajo" },
    ],
    requirements: [
      "Repositorio Git / GitHub para control de versiones",
      "SDK oficial del proveedor IA",
      "Claves secretas en backend",
    ],
    idealFor: [
      "Convertir un prototipo en producto real",
      "Lógica compleja o sensible al coste",
      "Desarrollarlo paso a paso conversando",
    ],
    snippetTitle: "Regla de seguridad",
    snippet: `NUNCA pongas tu API Key en index.html o app.js público.
Guárdala en el backend (Worker, n8n o Make).`,
    note: "Incluso sin saber programar, podemos mantenerlo juntos en pocos archivos.",
  },
];

const CHECKLIST_ITEMS = [
  { id: "chk-1", title: "Explorar el catálogo e inspector", desc: "Pulsa cualquier proyecto para ver sus pasos y plantilla de referencia." },
  { id: "chk-2", title: "Elegir un caso real sencillo", desc: "Clasificar correos, resumir noticias o atender un formulario." },
  { id: "chk-3", title: "Probar en n8n o Make", desc: "Make es inmediato en nube; n8n también puede ejecutarse en Docker." },
  { id: "chk-4", title: "Conectar un primer Webhook", desc: "Prueba a enviar un formulario hacia un escenario de test." },
  { id: "chk-5", title: "Revisar comparativa y recomendador", desc: "Elige la herramienta adecuada antes de escalar el flujo." },
];

const state = {
  nav: "hub",
  category: "todas",
  level: "todos",
  query: "",
  view: loadJson("blin404_mac_view", "grid"),
  selectedId: null,
  wizard: { goal: "apps", skill: "nocode", hosting: "nube" },
  checked: loadJson("blin404_checklist_v1", {}),
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function initTheme() {
  const saved = loadJson("blin404_mac_theme", "light");
  document.documentElement.setAttribute("data-theme", saved === "dark" ? "dark" : "light");

  document.getElementById("themeToggle").addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme");
    const next = curr === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    saveJson("blin404_mac_theme", next);
    showToast(next === "dark" ? "Aspecto oscuro" : "Aspecto claro");
  });
}

function updateCounts() {
  const map = {
    countTodas: OPTIONS.length,
    countAgentes: OPTIONS.filter((i) => i.category === "agentes").length,
    countN8n: OPTIONS.filter((i) => i.category === "n8n").length,
    countMake: OPTIONS.filter((i) => i.category === "make").length,
    countOtras: OPTIONS.filter((i) => i.category === "otras").length,
  };
  for (const [id, val] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  }
}

function getFiltered() {
  const q = state.query.trim().toLowerCase();
  return OPTIONS.filter((item) => {
    if (state.category !== "todas" && item.category !== state.category) return false;
    if (state.level !== "todos" && item.level !== state.level) return false;
    if (!q) return true;
    return [item.title, item.summary, CATEGORY_LABELS[item.category], LEVEL_LABELS[item.level], item.tags.join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

function renderHub() {
  document.getElementById("hubName").textContent = PROFILE.name;
  document.getElementById("hubBio").textContent = PROFILE.bio;

  const activeSocials = PROFILE.socials.filter((s) => s.configured && s.url);
  document.getElementById("socialGrid").innerHTML = activeSocials
    .map(
      (s) => `
        <a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
          <span class="social-icon" style="background:${esc(s.bg)}">${esc(s.short)}</span>
          <span class="social-meta">
            <strong>${esc(s.label)}</strong>
            <small>${esc(s.handle)}</small>
          </span>
          <span class="social-arrow" aria-hidden="true">↗</span>
        </a>
      `
    )
    .join("");

  document.getElementById("hubProjectsGrid").innerHTML = PROFILE.featured
    .map((f) => {
      const count = OPTIONS.filter((o) => o.category === f.targetCat).length;
      return `
        <button class="hub-project-card" type="button" data-go-nav="catalog" data-go-cat="${esc(f.targetCat)}">
          <div class="card-head">
            <span class="app-tile ${esc(f.category)}">${esc(CATEGORY_SHORT[f.category])}</span>
            <span class="level-text">${count} flujos</span>
          </div>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.desc)}</p>
          <div class="card-foot">
            <strong>Abrir sección</strong>
            <span>→</span>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderActiveNav() {
  const panes = {
    hub: document.getElementById("viewHub"),
    games: document.getElementById("viewGames"),
    catalog: document.getElementById("viewCatalog"),
    compare: document.getElementById("viewCompare"),
    selector: document.getElementById("viewSelector"),
    reminders: document.getElementById("viewReminders"),
  };
  for (const [key, el] of Object.entries(panes)) {
    el.hidden = key !== state.nav;
  }

  for (const btn of document.querySelectorAll(".sb-item")) {
    const isMatch =
      btn.dataset.nav === state.nav &&
      (state.nav !== "catalog" || btn.dataset.category === state.category);
    btn.classList.toggle("active", isMatch);
  }

  if (state.nav !== "catalog") {
    closeInspector();
  }
  if (state.nav !== "games") {
    if (typeof stopActiveGame === "function") stopActiveGame();
  } else if (typeof renderGamesList === "function") {
    renderGamesList();
  }
}

function renderCatalog() {
  const [title, subtitle] = VIEW_TITLES[state.category] || VIEW_TITLES.todas;
  document.getElementById("paneTitle").textContent = title;
  document.getElementById("paneSubtitle").textContent = subtitle;

  const container = document.getElementById("catalogContainer");
  const empty = document.getElementById("emptyState");
  const countEl = document.getElementById("resultsCount");

  const items = getFiltered();
  countEl.textContent = `${items.length} ${items.length === 1 ? "elemento" : "elementos"}`;

  if (items.length === 0) {
    container.innerHTML = "";
    container.className = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;

  if (state.view === "list") {
    container.className = "mac-list";
    container.innerHTML = items
      .map((item) => `
        <button class="list-row ${state.selectedId === item.id ? "selected" : ""}" type="button" data-open-id="${esc(item.id)}">
          <span class="app-tile ${esc(item.category)}">${esc(CATEGORY_SHORT[item.category])}</span>
          <span class="list-title">
            <strong>${esc(item.title)}</strong>
            <small>${esc(item.summary)}</small>
          </span>
          <span class="list-cell"><span class="cat-chip ${esc(item.category)}">${esc(CATEGORY_LABELS[item.category])}</span></span>
          <span class="list-cell">${esc(LEVEL_LABELS[item.level])}</span>
          <span class="list-cell">${esc(item.time)}</span>
        </button>
      `)
      .join("");
    return;
  }

  container.className = "mac-grid";
  container.innerHTML = items
    .map((item) => `
      <button class="mac-card ${state.selectedId === item.id ? "selected" : ""}" type="button" data-open-id="${esc(item.id)}">
        <div class="card-head">
          <span class="app-tile ${esc(item.category)}">${esc(CATEGORY_SHORT[item.category])}</span>
          <span class="level-text">${esc(LEVEL_LABELS[item.level])}</span>
        </div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.summary)}</p>
        <div class="card-foot">
          <strong>${esc(CATEGORY_LABELS[item.category])}</strong>
          <span>${esc(item.time)}</span>
        </div>
      </button>
    `)
    .join("");
}

function openInspector(id) {
  const item = OPTIONS.find((x) => x.id === id);
  if (!item) return;

  state.selectedId = id;
  if (state.nav === "catalog") renderCatalog();

  const panel = document.getElementById("inspectorPanel");
  const body = document.getElementById("inspectorBody");

  body.innerHTML = `
    <div class="insp-hero">
      <span class="app-tile ${esc(item.category)}">${esc(CATEGORY_SHORT[item.category])}</span>
      <div>
        <h2>${esc(item.title)}</h2>
      </div>
    </div>
    <p class="insp-desc">${esc(item.summary)}</p>

    <div class="insp-props">
      <div><span>Categoría</span><strong>${esc(CATEGORY_LABELS[item.category])}</strong></div>
      <div><span>Dificultad</span><strong>${esc(LEVEL_LABELS[item.level])}</strong></div>
      <div><span>Tiempo estimado</span><strong>${esc(item.time)}</strong></div>
      <div><span>Coste aprox.</span><strong>${esc(item.cost)}</strong></div>
    </div>

    <div class="insp-section">
      <h3>Flujo paso a paso</h3>
      <ol class="insp-steps">
        ${item.steps
          .map(
            (s, i) => `
            <li>
              <span class="step-num">${i + 1}</span>
              <div>
                <strong>${esc(s.name)}</strong>
                <small>${esc(s.kind)} · ${esc(s.desc)}</small>
              </div>
            </li>`
          )
          .join("")}
      </ol>
    </div>

    <div class="insp-section">
      <h3>Qué necesitas</h3>
      <ul class="insp-list">
        ${item.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}
      </ul>
    </div>

    <div class="insp-section">
      <h3>Cuándo conviene</h3>
      <ul class="insp-list">
        ${item.idealFor.map((u) => `<li>${esc(u)}</li>`).join("")}
      </ul>
    </div>

    <div class="insp-section">
      <div class="code-head">
        <h3>${esc(item.snippetTitle)}</h3>
        <button id="copySnippetBtn" class="mac-btn" type="button" style="padding:3px 10px;font-size:11.5px;">Copiar</button>
      </div>
      <pre class="code-block"><code id="snippetCode">${esc(item.snippet)}</code></pre>
    </div>

    <div class="insp-note">
      <strong>Nota:</strong> ${esc(item.note)}
    </div>
  `;

  panel.hidden = false;

  document.getElementById("copySnippetBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(item.snippet);
      showToast("Plantilla copiada");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("snippetCode"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      showToast("Texto seleccionado");
    }
  });
}

function closeInspector() {
  state.selectedId = null;
  document.getElementById("inspectorPanel").hidden = true;
  if (state.nav === "catalog") renderCatalog();
}

function getRecommendation() {
  const { goal, skill, hosting } = state.wizard;

  if (goal === "control" && skill === "dev") {
    return {
      cat: "otras",
      title: "Código propio (TS / Python)",
      reason: "Al trabajar con código (o ir generándolo juntos), consigues control total, costes mínimos y cero límites por operaciones.",
      points: ["Empieza con un endpoint mínimo y pruebas locales.", "Combínalo con n8n solo si necesitas conectores SaaS rápidos."],
      sampleId: "otras-codigo-propio",
    };
  }
  if (hosting === "propio" || goal === "agente" || (goal === "rag" && skill !== "nocode")) {
    return {
      cat: "n8n",
      title: "n8n (Docker o Cloud)",
      reason: "Combina flujos visuales, nodo AI Agent con memoria y herramientas, y posibilidad de ejecutarlo gratis en tu propio servidor.",
      points: ["Privacidad y sin pagar por cada operación pequeña.", "Escala bien cuando tus flujos crecen."],
      sampleId: goal === "rag" ? "n8n-rag-drive" : "n8n-ai-agent-memoria",
    };
  }
  if (goal === "rag" && skill === "nocode") {
    return {
      cat: "otras",
      title: "Dify o Flowise",
      reason: "Especializados en subir documentos, probar prompts y lanzar un chat RAG sin programar.",
      points: ["Evaluación integrada de respuestas.", "Listo para incrustarse en blin404.net."],
      sampleId: "otras-dify-flowise",
    };
  }
  if (goal === "apps" && skill === "nocode" && hosting === "nube") {
    return {
      cat: "make",
      title: "Make (o Zapier para 2 pasos)",
      reason: "La vía más rápida y visual para unir formularios, hojas, correo e IA sin instalar nada.",
      points: ["Routers y filtros muy intuitivos.", "Puedes pasar a n8n si más adelante necesitas autoalojamiento."],
      sampleId: "make-formularios-router",
    };
  }
  return {
    cat: "n8n",
    title: "Make primero, n8n después",
    reason: "Haz una prueba de 20 minutos en Make y luego replica un agente con memoria en n8n para comparar ambos.",
    points: ["Ambos se conectan muy bien por webhook.", "Decides con criterio tras una sola tarde."],
    sampleId: "n8n-leads-crm",
  };
}

function renderWizard() {
  const rec = getRecommendation();
  const box = document.getElementById("wizardResult");
  box.innerHTML = `
    <div><span class="cat-chip ${esc(rec.cat)}">Recomendado para ti</span></div>
    <h2>${esc(rec.title)}</h2>
    <p>${esc(rec.reason)}</p>
    <ul>${rec.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <button class="mac-btn primary" type="button" data-open-id="${esc(rec.sampleId)}">Abrir escenario sugerido</button>
  `;
}

function renderChecklist() {
  const doneCount = CHECKLIST_ITEMS.filter((it) => state.checked[it.id]).length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);
  document.getElementById("checklistProgress").textContent = `${doneCount} / ${CHECKLIST_ITEMS.length}`;
  const sbCount = document.getElementById("sidebarChecklistCount");
  if (sbCount) sbCount.textContent = `${doneCount}/${CHECKLIST_ITEMS.length}`;
  document.getElementById("checklistBar").style.width = `${pct}%`;

  document.getElementById("checklistList").innerHTML = CHECKLIST_ITEMS.map((item) => {
    const checked = Boolean(state.checked[item.id]);
    return `
      <li>
        <label class="rem-row ${checked ? "done" : ""}">
          <input class="rem-check" type="checkbox" data-check-id="${esc(item.id)}" ${checked ? "checked" : ""} />
          <span>
            <strong>${esc(item.title)}</strong>
            <small>${esc(item.desc)}</small>
          </span>
        </label>
      </li>
    `;
  }).join("");
}

function closeMobileSidebar() {
  document.getElementById("macSidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").hidden = true;
}

function initEvents() {
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearch");

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    clearBtn.hidden = !state.query;
    if (state.nav !== "catalog") {
      state.nav = "catalog";
      renderActiveNav();
    }
    renderCatalog();
  });

  clearBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    clearBtn.hidden = true;
    renderCatalog();
    searchInput.focus();
  });

  const gridBtn = document.getElementById("viewGridBtn");
  const listBtn = document.getElementById("viewListBtn");
  const syncView = () => {
    gridBtn.classList.toggle("active", state.view === "grid");
    listBtn.classList.toggle("active", state.view === "list");
  };
  syncView();

  for (const btn of [gridBtn, listBtn]) {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      saveJson("blin404_mac_view", state.view);
      syncView();
      if (state.nav !== "catalog") {
        state.nav = "catalog";
        renderActiveNav();
      }
      renderCatalog();
    });
  }

  document.getElementById("macSidebar").addEventListener("click", (e) => {
    const navBtn = e.target.closest("button.sb-item");
    if (navBtn) {
      state.nav = navBtn.dataset.nav;
      if (navBtn.dataset.category) state.category = navBtn.dataset.category;
      renderActiveNav();
      if (state.nav === "catalog") renderCatalog();
      closeMobileSidebar();
    }
  });

  document.getElementById("levelFilter").addEventListener("click", (e) => {
    const lvlBtn = e.target.closest("[data-level]");
    if (!lvlBtn) return;
    state.level = lvlBtn.dataset.level;
    for (const el of document.querySelectorAll("#levelFilter [data-level]")) {
      el.classList.toggle("active", el === lvlBtn);
    }
    renderCatalog();
  });

  document.getElementById("catalogContainer").addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-id]");
    if (card) openInspector(card.dataset.openId);
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.category = "todas";
    state.level = "todos";
    state.query = "";
    searchInput.value = "";
    clearBtn.hidden = true;
    for (const el of document.querySelectorAll("#levelFilter [data-level]")) {
      el.classList.toggle("active", el.dataset.level === "todos");
    }
    renderActiveNav();
    renderCatalog();
  });

  document.getElementById("viewSelector").addEventListener("click", (e) => {
    const seg = e.target.closest(".seg-btn[data-group]");
    if (seg) {
      const { group, value } = seg.dataset;
      state.wizard[group] = value;
      for (const el of document.querySelectorAll(`.seg-btn[data-group="${group}"]`)) {
        el.classList.toggle("active", el === seg);
      }
      renderWizard();
      return;
    }

    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn) {
      openInspector(openBtn.dataset.openId);
    }
  });

  document.getElementById("checklistList").addEventListener("change", (e) => {
    const chk = e.target.closest("input[data-check-id]");
    if (!chk) return;
    state.checked[chk.dataset.checkId] = chk.checked;
    saveJson("blin404_checklist_v1", state.checked);
    renderChecklist();
  });

  document.getElementById("inspectorClose").addEventListener("click", closeInspector);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeInspector();
      closeMobileSidebar();
    }
  });

  document.getElementById("sidebarToggle").addEventListener("click", () => {
    document.getElementById("macSidebar").classList.add("open");
    document.getElementById("sidebarOverlay").hidden = false;
  });
  document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);

  document.getElementById("copySiteLinkBtn").addEventListener("click", async () => {
    const shareUrl =
      window.location.protocol === "https:" || window.location.protocol === "http:"
        ? `${window.location.origin}${window.location.pathname}`
        : PROFILE.siteUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(`Enlace copiado: ${shareUrl}`);
    } catch {
      showToast(shareUrl);
    }
  });

  document.getElementById("viewHub").addEventListener("click", (e) => {
    const navGo = e.target.closest("[data-go-nav]");
    if (navGo) {
      state.nav = navGo.dataset.goNav;
      if (navGo.dataset.goCat) state.category = navGo.dataset.goCat;
      renderActiveNav();
      if (state.nav === "catalog") renderCatalog();
      return;
    }
  });

  document.getElementById("gamesGrid").addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-game]");
    if (playBtn && typeof launchGame === "function") {
      launchGame(playBtn.dataset.playGame);
    }
  });

  document.getElementById("backToGamesBtn").addEventListener("click", () => {
    if (typeof renderGamesList === "function") renderGamesList();
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2000);
}

initTheme();
updateCounts();
renderHub();
if (typeof renderGamesList === "function") renderGamesList();
renderActiveNav();
renderCatalog();
renderWizard();
renderChecklist();
initEvents();

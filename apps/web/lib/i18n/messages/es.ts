export const esMessages = {
  meta: {
    titleDefault: "PromptForge",
    titleTemplate: "%s · PromptForge",
    description:
      "Diseña, versiona, compara y evalúa prompts en un workspace open source con una interfaz premium."
  },
  common: {
    appName: "PromptForge",
    appTagline: "Diseña, compara y evalúa",
    dashboard: "Dashboard",
    projects: "Proyectos",
    prompts: "Prompts",
    playground: "Playground",
    datasets: "Datasets",
    runs: "Corridas",
    settings: "Ajustes",
    admin: "Admin",
    gallery: "Galería",
    docs: "Docs",
    public: "Público",
    private: "Privado",
    open: "Abrir",
    save: "Guardar",
    create: "Crear",
    update: "Actualizar",
    delete: "Eliminar",
    duplicate: "Duplicar",
    restore: "Restaurar",
    resolve: "Resolver",
    provider: "Proveedor",
    model: "Modelo",
    tokens: "tokens",
    views: "vistas",
    rows: "filas",
    notes: "Notas",
    prompt: "Prompt",
    collection: "Colección",
    project: "Proyecto",
    loading: "Cargando...",
    noWorkspace: "No se encontró ningún workspace.",
    noProject: "Sin proyecto",
    noCollection: "Sin colección",
    noNotes: "Sin notas",
    pending: "Pendiente",
    unscored: "Sin puntuar",
    backToLanding: "Volver al inicio",
    openDashboard: "Abrir dashboard",
    language: "Idioma",
    spanish: "Español",
    english: "Inglés",
    guest: "Invitado",
    authenticated: "Autenticado",
    user: "Usuario",
    copied: "Copiado",
    copy: "Copiar"
  },
  navigation: {
    dashboard: { label: "Dashboard", description: "Resumen" },
    projects: { label: "Proyectos", description: "Workspaces" },
    prompts: { label: "Prompts", description: "Biblioteca" },
    playground: { label: "Playground", description: "Comparar modelos" },
    datasets: { label: "Datasets", description: "Suites de evals" },
    runs: { label: "Corridas", description: "Historial" },
    settings: { label: "Ajustes", description: "Perfil" },
    admin: {
      badge: "Admin",
      title: "Moderación lista",
      description: "Revisa reportes, prompts públicos y actividad del sistema."
    }
  },
  theme: {
    buttonFallback: "Tema",
    light: "Claro",
    dark: "Oscuro"
  },
  languageSwitcher: {
    label: "Cambiar idioma"
  },
  marketingHeader: {
    gallery: "Galería",
    docs: "Docs",
    login: "Entrar",
    start: "Empezar a construir"
  },
  landing: {
    badge: "Workspace open source para prompt engineering",
    title:
      "Diseña, compara y evalúa prompts en un workspace que merece una estrella en GitHub.",
    description:
      "PromptForge es el laboratorio local-first premium para desarrolladores, makers y equipos de IA que quieren versionado de prompts, evals, compartición y comparación de modelos en un único producto open source pulido.",
    primaryCta: "Crear workspace",
    proofPoints: [
      "Monorepo open source con docs, CI y datos seed",
      "Funciona en local con SQLite y un provider mock",
      "Listo para adapters OpenAI-compatible y Ollama"
    ],
    featureCards: [
      {
        title: "Versionado de prompts que se siente nativo",
        description:
          "Crea, ramifica, compara y restaura versiones sin convertir tu flujo de IA en una hoja de cálculo."
      },
      {
        title: "Comparación side-by-side entre modelos",
        description:
          "Ejecuta el mismo prompt en distintos providers, compara outputs y sigue latencia, tokens y costo estimado."
      },
      {
        title: "Datasets y evals integrados",
        description:
          "Curá casos reales de prueba, corré suites de prompts y puntuá resultados de forma manual o con heurísticas incorporadas."
      }
    ],
    demoCard: {
      eyebrow: "Playground",
      title: "Duelos de prompts para soporte",
      badge: "Mock Studio",
      editor: "Editor de prompts",
      comparison: "Vista comparativa",
      footer: "Incluye estimación de tokens, costo y historial de ejecuciones"
    }
  },
  auth: {
    badge: "Acceso a PromptForge",
    demoAccess: {
      idle: "Entrar al workspace demo",
      pending: "Abriendo demo..."
    },
    login: {
      title: "Lanza mejores prompts con criterio.",
      description:
        "Inicia sesión para abrir tu workspace, comparar outputs y mantener un historial versionado que realmente se siente premium.",
      email: "Email",
      password: "Contraseña",
      emailPlaceholder: "demo@promptforge.dev",
      passwordPlaceholder: "Tu contraseña",
      submit: "Entrar",
      submitting: "Entrando...",
      forgotPassword: "¿Olvidaste tu contraseña?",
      register: "Crear una cuenta"
    },
    register: {
      title: "Crea tu laboratorio de prompts para IA.",
      description:
        "PromptForge te da versionado, evals, comparación de modelos y páginas públicas para compartir dentro de un workspace open source pulido.",
      name: "Nombre",
      username: "Usuario",
      email: "Email",
      password: "Contraseña",
      usernameHint: "minúsculas, números y guiones",
      namePlaceholder: "Ada Lovelace",
      usernamePlaceholder: "ada-labs",
      emailPlaceholder: "ada@forge.dev",
      passwordPlaceholder: "Al menos 8 caracteres",
      submit: "Crear cuenta",
      submitting: "Creando workspace...",
      hasAccount: "Ya tengo una cuenta"
    },
    forgotPassword: {
      title: "Restablecer acceso",
      description:
        "PromptForge genera un token de recuperación seguro. En desarrollo local mostramos el enlace de vista previa para que no se corte tu flujo.",
      email: "Email",
      emailPlaceholder: "demo@promptforge.dev",
      submit: "Generar enlace de recuperación",
      submitting: "Generando...",
      preview: "Enlace local de vista previa:"
    },
    resetPassword: {
      title: "Crea una contraseña nueva",
      description: "Elige una contraseña nueva para recuperar el acceso a tu workspace de PromptForge.",
      password: "Nueva contraseña",
      passwordPlaceholder: "Una contraseña más fuerte",
      submit: "Actualizar contraseña",
      submitting: "Actualizando..."
    }
  },
  commandPalette: {
    button: "Buscar prompts, datasets y proyectos",
    title: "Paleta de comandos",
    placeholder: "Buscar prompts, proyectos y datasets...",
    empty: "Escribe para buscar dentro de tu workspace."
  },
  userMenu: {
    label: "Perfil del workspace",
    settings: "Ajustes",
    playground: "Abrir playground",
    admin: "Panel admin",
    signOut: "Cerrar sesión",
    signingOut: "Cerrando sesión..."
  },
  dashboard: {
    eyebrow: "Resumen del workspace",
    title: "Bienvenido de nuevo, {name}",
    description:
      "Sigue el ritmo de tus prompts, la actividad reciente, el uso por modelo y los accesos rápidos que usas todos los días.",
    openPlayground: "Abrir playground",
    newPromptFlow: "Nuevo flujo de prompt",
    guestBadge: "Demo invitado",
    guestMessage:
      "Este workspace es de solo lectura. Inicia sesión o crea una cuenta para guardar cambios.",
    onboardingBadge: "Onboarding",
    onboardingTitle: "Termina tu setup en dos minutos",
    onboardingDescription:
      "Actualiza tu perfil, crea tu primer prompt y abre el playground. PromptForge guardará cada versión y corrida a partir de ahí.",
    updateProfile: "Actualizar perfil",
    createFirstPrompt: "Crear primer prompt",
    metrics: {
      recentPrompts: {
        label: "Prompts recientes",
        helper: "Prompts actualizados más recientemente en tu workspace."
      },
      runs: {
        label: "Corridas de prompts",
        helper: "Ejecuciones guardadas desde playground y evals."
      },
      datasets: {
        label: "Datasets",
        helper: "Suites listas para evaluaciones repetibles."
      },
      shares: {
        label: "Compartidos públicos",
        helper: "Snapshots visibles actualmente en la galería."
      }
    },
    recentPromptsEyebrow: "Prompts recientes",
    recentPromptsTitle: "Sigue donde lo dejaste",
    viewProjects: "Ver proyectos"
  },
  activityFeed: {
    eyebrow: "Actividad",
    title: "Movimiento reciente",
    kinds: {
      "prompt.created": "Prompt creado",
      "run.completed": "Corrida completada",
      "eval.completed": "Evaluación completada",
      "prompt.shared": "Prompt compartido",
      "dataset.created": "Dataset creado"
    }
  },
  usageChart: {
    eyebrow: "Uso por modelo",
    title: "Mezcla de ejecuciones",
    empty: "El uso por modelo aparecerá aquí después de tus primeras corridas."
  },
  projects: {
    eyebrow: "Proyectos",
    title: "Ordena la fragua",
    description:
      "Los proyectos y colecciones agrupan prompts, experimentos y evals según superficies reales de producto.",
    createProjectTitle: "Crear proyecto",
    createProjectDescription: "Agrupa prompts, corridas y evals bajo una iniciativa concreta.",
    createCollectionTitle: "Crear colección",
    createCollectionDescription: "Las colecciones mantienen los prompts ordenados dentro de un proyecto.",
    projectName: "Nombre del proyecto",
    accentColor: "Color de acento",
    projectDescription: "Descripción",
    collectionName: "Nombre de la colección",
    collectionDescription: "Descripción",
    projectSelect: "Proyecto",
    noProjectOption: "Sin proyecto",
    createProject: "Crear proyecto",
    creatingProject: "Creando...",
    createCollection: "Crear colección",
    creatingCollection: "Creando...",
    projectNamePlaceholder: "Copilotos de soporte",
    accentPlaceholder: "cyan",
    projectDescriptionPlaceholder: "Describe el objetivo, los usuarios y la dirección de los prompts.",
    collectionNamePlaceholder: "Escalaciones",
    collectionDescriptionPlaceholder: "Descripción breve para esta agrupación.",
    promptsCount: "{count} prompts",
    collectionsCount: "{count} colecciones"
  },
  projectDetail: {
    eyebrow: "Detalle del proyecto",
    action: "Correr prompt del proyecto",
    promptsTitle: "Prompts en este proyecto",
    collectionsTitle: "Colecciones",
    collectionPromptCount: "{count} prompts"
  },
  promptsPage: {
    eyebrow: "Biblioteca de prompts",
    title: "Construye prompts con estructura",
    description:
      "Crea, organiza, marca como favorito y publica prompts con versionado y colecciones integrados al flujo."
  },
  promptsBoard: {
    createTitle: "Crear prompt",
    createDescription: "Empieza desde cero y guarda la primera versión al instante.",
    title: "Título",
    summary: "Resumen",
    project: "Proyecto",
    collection: "Colección",
    systemPrompt: "Prompt de sistema",
    userPrompt: "Prompt de usuario",
    tags: "Tags",
    temperature: "Temperature",
    maxTokens: "Max tokens",
    publish: "Publicar en la galería pública",
    create: "Guardar prompt",
    creating: "Creando...",
    titlePlaceholder: "Concierge de recuperación de crisis",
    summaryPlaceholder: "Respuesta empática de soporte para entregas fallidas.",
    userPromptPlaceholder: "Escribe aquí el prompt orientado al usuario.",
    tagsPlaceholder: "soporte, produccion",
    noProjectOption: "Sin proyecto",
    noCollectionOption: "Sin colección",
    filterTitle: "Filtrar biblioteca",
    filterDescription: "Busca por título, resumen, tags o nombre de proyecto.",
    searchPlaceholder: "Buscar prompts...",
    favoritesOnly: "Solo favoritos",
    results: "{count} prompts coinciden con tus filtros actuales.",
    emptyTitle: "Ningún prompt coincide con este filtro",
    emptyDescription: "Prueba ampliar la búsqueda o crea un prompt nuevo para poblar la biblioteca.",
    open: "Abrir"
  },
  favoriteButton: {
    idle: "Favorito",
    active: "En favoritos"
  },
  promptDetail: {
    eyebrow: "Workbench de prompts",
    description:
      "Edita el prompt activo, conserva cada cambio relevante como versión, publica snapshots y revisa el historial de corridas."
  },
  promptWorkbench: {
    changeNote: "Nota del cambio",
    changeNotePlaceholder: "¿Qué cambió en esta versión?",
    publicGallery: "Visible en la galería pública",
    saveVersion: "Guardar nueva versión",
    savingVersion: "Guardando...",
    duplicate: "Duplicar",
    delete: "Eliminar",
    sharingTitle: "Compartir y exportar",
    sharingDescription:
      "Publica snapshots, copia Markdown o exporta el payload completo del prompt para APIs y documentación.",
    copyPrompt: "Copiar prompt",
    copyPayload: "Copiar payload API",
    copyMarkdown: "Copiar como Markdown",
    snapshotTitle: "Crear snapshot público",
    snapshotButton: "Crear enlace para compartir",
    snapshotCreating: "Creando...",
    snapshotTitlePlaceholder: "Título del snapshot",
    snapshotSummaryPlaceholder: "Resumen",
    snapshotExcerptPlaceholder: "Extracto del output",
    includeInGallery: "Incluir en la galería pública",
    versionDiffTitle: "Diff de versiones",
    versionDiffDescription: "Compara línea por línea las dos versiones más recientes.",
    versionDiffEmpty: "Guarda otra versión para desbloquear el diff.",
    versionTimelineTitle: "Timeline de versiones",
    restore: "Restaurar",
    runHistoryTitle: "Historial de corridas"
  },
  versionDiff: {
    type: "Tipo",
    content: "Contenido"
  },
  playgroundPage: {
    eyebrow: "Playground",
    title: "Compara outputs con intención",
    description:
      "Ejecuta el mismo payload de prompt en varios providers, inspecciona latencia y costo por tokens, y conserva el historial."
  },
  playground: {
    editorTitle: "Editor de prompts",
    editorDescription: "Ajusta instrucciones de sistema, prompt de usuario y parámetros de generación.",
    loadPrompt: "Cargar desde un prompt guardado",
    temperature: "Temperature",
    systemPrompt: "Prompt de sistema",
    userPrompt: "Prompt de usuario",
    comparisonTitle: "Carriles comparativos",
    comparisonDescription: "Ejecuta dos providers en paralelo con el mismo payload.",
    lane: "Carril {lane}",
    provider: "Proveedor",
    model: "Modelo",
    run: "Correr comparación side-by-side",
    running: "Ejecutando comparación...",
    copyOutput: "Copiar output",
    emptyTitle: "Todavía no hay comparación",
    emptyDescription:
      "Selecciona dos providers, ajusta el prompt y ejecuta el playground para comparar outputs en paralelo."
  },
  datasetsPage: {
    eyebrow: "Datasets de eval",
    title: "Exige tus prompts con inputs repetibles",
    description:
      "Crea datasets, puntúa outputs y exporta resultados para analizarlos fuera del producto."
  },
  datasets: {
    createTitle: "Crear dataset",
    createDescription: "Construye suites de evaluación con inputs reales y outputs esperados.",
    runTitle: "Correr eval",
    runDescription: "Elige un dataset y un prompt, luego puntúa outputs fila por fila.",
    datasetName: "Nombre del dataset",
    description: "Descripción",
    datasetPlaceholder: "Benchmark de tono para soporte",
    descriptionPlaceholder: "Describe qué valida este dataset.",
    addRow: "Agregar fila",
    saveDataset: "Guardar dataset",
    rowLabelPlaceholder: "Etiqueta de fila",
    inputPlaceholder: "Input",
    expectedOutputPlaceholder: "Output esperado",
    notesPlaceholder: "Notas",
    selectDataset: "Dataset",
    selectPrompt: "Prompt",
    provider: "Proveedor",
    model: "Modelo",
    runEval: "Correr evaluación",
    runningEval: "Ejecutando eval...",
    rowsReady: "{count} filas listas para ejecutar.",
    evalRunsCount: "{count} ejecuciones de eval",
    caseLabel: "Caso {index}",
    createFirst: "Crea primero un dataset para desbloquear las evals.",
    exportJson: "Exportar JSON",
    exportCsv: "Exportar CSV",
    tableRow: "Fila",
    tableExpected: "Output esperado",
    tableNotes: "Notas",
    scoreNote: "Revisado manualmente."
  },
  runsPage: {
    eyebrow: "Historial de ejecuciones",
    title: "Inspecciona cada corrida",
    description:
      "Sigue ejecuciones de prompts, compara outputs en el tiempo y revisa lotes de evaluación con sus puntajes guardados.",
    playgroundRuns: "Corridas del playground",
    evalRuns: "Corridas de eval"
  },
  settingsPage: {
    eyebrow: "Ajustes",
    title: "Perfil y configuración local",
    description:
      "Actualiza tu identidad pública, confirma el modo de sesión y mantén visible tu setup local de providers."
  },
  settings: {
    profileTitle: "Perfil",
    profileDescription: "Tu identidad pública a través de workspaces y snapshots compartidos.",
    name: "Nombre",
    username: "Usuario",
    headline: "Headline",
    bio: "Bio",
    headlinePlaceholder: "Prompt engineer · builder orientado a producto",
    bioPlaceholder: "Cuenta qué construyes y cómo te gusta trabajar.",
    update: "Actualizar perfil",
    updating: "Guardando...",
    localSetupTitle: "Setup local",
    localSetupMock:
      "Mock Studio funciona sin claves y es ideal para demos, capturas y pruebas locales.",
    localSetupProviders:
      "Configura OPENAI_BASE_URL, OPENAI_API_KEY u OLLAMA_BASE_URL para desbloquear providers reales.",
    productivityTitle: "Productividad",
    commandPalette: "Paleta de comandos",
    sessionMode: "Modo de sesión"
  },
  adminPage: {
    eyebrow: "Admin",
    title: "Moderación y salud del sistema",
    description:
      "Revisa prompts públicos, resuelve reportes, gestiona roles y mantén segura la galería para colaborar en abierto."
  },
  admin: {
    users: "Usuarios",
    reports: "Reportes",
    publicPrompts: "Prompts públicos",
    systemMetrics: {
      workspaces: "Workspaces",
      runs: "Corridas",
      publicPrompts: "Prompts públicos",
      flaggedPrompts: "Prompts reportados"
    },
    reportedBy: "Reportado por {name}",
    anonymous: "anónimo",
    resolve: "Resolver",
    restorePrompt: "Restaurar prompt",
    hidePrompt: "Ocultar prompt",
    byAuthor: "por {name}",
    workspacesCount: "{count} workspaces",
    reportsCount: "{count} reportes"
  },
  galleryPage: {
    eyebrow: "Galería pública",
    title: "Showcases de prompts que vale la pena compartir",
    description:
      "Explora snapshots públicos, reutiliza estructuras sólidas y descubre cómo otros evalúan el comportamiento de sus modelos."
  },
  gallery: {
    byAuthor: "por {name} · {views} vistas",
    copyLink: "Copiar enlace"
  },
  docsPage: {
    eyebrow: "Docs",
    title: "Entiende la arquitectura rápido",
    description:
      "Un overview compacto para contributors que quieren recorrer el código antes de sumergirse en el README.",
    guideBadge: "Guía",
    sections: [
      {
        title: "Cómo funciona",
        body:
          "PromptForge guarda prompts, versiones, corridas y datasets de evaluación en Prisma. El playground usa un registro de adapters para alternar entre modelos mock, OpenAI-compatible y Ollama local."
      },
      {
        title: "Local-first por defecto",
        body:
          "SQLite junto al provider mock hacen que todo el stack sea usable sin servicios externos. Agrega credenciales solo cuando quieras comparaciones reales."
      },
      {
        title: "Listo para open source",
        body:
          "El repositorio incluye CI, tests, datos seed, templates de GitHub y un README cuidado para que cualquier contributor pueda clonar, ejecutar y empezar a enviar cambios."
      }
    ]
  },
  notFound: {
    title: "Ese rastro de prompt se enfrió.",
    description:
      "La página que pediste no existe, fue ocultada por moderación o se movió a otra parte del workspace."
  },
  sharePage: {
    copyShareLink: "Copiar enlace",
    copyPrompt: "Copiar prompt",
    systemPrompt: "Prompt de sistema",
    userPrompt: "Prompt de usuario",
    snapshotExcerpt: "Extracto del snapshot"
  },
  toasts: {
    copiedToClipboard: "Copiado al portapapeles.",
    comparisonComplete: "Comparación completada.",
    evaluationComplete: "Evaluación finalizada.",
    demoReady: "Workspace demo listo.",
    signedOut: "Sesión cerrada."
  }
} as const;

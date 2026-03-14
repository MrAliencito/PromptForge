import type { MessageSchema } from "../schema";

export const enMessages = {
  meta: {
    titleDefault: "PromptForge",
    titleTemplate: "%s · PromptForge",
    description:
      "Design, version, compare and evaluate prompts inside an open source workspace with a premium interface."
  },
  common: {
    appName: "PromptForge",
    appTagline: "Design, compare and evaluate",
    dashboard: "Dashboard",
    projects: "Projects",
    prompts: "Prompts",
    playground: "Playground",
    datasets: "Datasets",
    runs: "Runs",
    settings: "Settings",
    admin: "Admin",
    gallery: "Gallery",
    docs: "Docs",
    public: "Public",
    private: "Private",
    open: "Open",
    save: "Save",
    create: "Create",
    update: "Update",
    delete: "Delete",
    duplicate: "Duplicate",
    restore: "Restore",
    resolve: "Resolve",
    provider: "Provider",
    model: "Model",
    tokens: "tokens",
    views: "views",
    rows: "rows",
    notes: "Notes",
    prompt: "Prompt",
    collection: "Collection",
    project: "Project",
    loading: "Loading...",
    noWorkspace: "No workspace found.",
    noProject: "No project",
    noCollection: "No collection",
    noNotes: "No notes",
    pending: "Pending",
    unscored: "Unscored",
    backToLanding: "Back to landing",
    openDashboard: "Open dashboard",
    language: "Language",
    spanish: "Spanish",
    english: "English",
    guest: "Guest",
    authenticated: "Authenticated",
    user: "User",
    copied: "Copied",
    copy: "Copy"
  },
  navigation: {
    dashboard: { label: "Dashboard", description: "Overview" },
    projects: { label: "Projects", description: "Workspaces" },
    prompts: { label: "Prompts", description: "Library" },
    playground: { label: "Playground", description: "Compare models" },
    datasets: { label: "Datasets", description: "Eval suites" },
    runs: { label: "Runs", description: "History" },
    settings: { label: "Settings", description: "Profile" },
    admin: {
      badge: "Admin",
      title: "Moderation ready",
      description: "Review reports, public prompts and system activity."
    }
  },
  theme: {
    buttonFallback: "Theme",
    light: "Light",
    dark: "Dark"
  },
  languageSwitcher: {
    label: "Switch language"
  },
  marketingHeader: {
    gallery: "Gallery",
    docs: "Docs",
    login: "Log in",
    start: "Start building"
  },
  landing: {
    badge: "Open source prompt engineering workspace",
    title:
      "Design, compare and evaluate prompts in a workspace that deserves a GitHub star.",
    description:
      "PromptForge is the premium local-first lab for developers, makers and AI teams who want prompt versioning, evals, sharing and model comparison in one polished open source product.",
    primaryCta: "Create workspace",
    proofPoints: [
      "Open source monorepo with docs, CI and seed data",
      "Works locally with SQLite and a mock provider",
      "Ready for OpenAI-compatible and Ollama adapters"
    ],
    featureCards: [
      {
        title: "Prompt versioning that feels native",
        description:
          "Create, branch, diff and restore prompt versions without turning your AI workflow into a spreadsheet."
      },
      {
        title: "Side-by-side model comparison",
        description:
          "Run the same prompt across providers, compare outputs and track latency, tokens and estimated cost."
      },
      {
        title: "Datasets and evals built in",
        description:
          "Curate real test cases, run prompt suites and score outputs manually or with built-in heuristics."
      }
    ],
    demoCard: {
      eyebrow: "Playground",
      title: "Support prompt showdown",
      badge: "Mock Studio",
      editor: "Prompt editor",
      comparison: "Comparison view",
      footer: "Includes token estimate, cost hint and execution history"
    }
  },
  auth: {
    badge: "PromptForge Access",
    demoAccess: {
      idle: "Enter demo workspace",
      pending: "Opening demo..."
    },
    login: {
      title: "Ship better prompts with taste.",
      description:
        "Sign in to access your workspace, compare outputs and keep a versioned history that actually feels premium.",
      email: "Email",
      password: "Password",
      emailPlaceholder: "demo@promptforge.dev",
      passwordPlaceholder: "Your password",
      submit: "Sign in",
      submitting: "Signing in...",
      forgotPassword: "Forgot password?",
      register: "Create an account"
    },
    register: {
      title: "Create your AI prompt lab.",
      description:
        "PromptForge gives you prompt versioning, evals, model comparison and public share pages in a polished open source workspace.",
      name: "Name",
      username: "Username",
      email: "Email",
      password: "Password",
      usernameHint: "lowercase, numbers and dashes",
      namePlaceholder: "Ada Lovelace",
      usernamePlaceholder: "ada-labs",
      emailPlaceholder: "ada@forge.dev",
      passwordPlaceholder: "At least 8 characters",
      submit: "Create account",
      submitting: "Creating workspace...",
      hasAccount: "I already have an account"
    },
    forgotPassword: {
      title: "Reset access",
      description:
        "PromptForge generates a secure reset token. In local development we show the preview link so you can keep moving.",
      email: "Email",
      emailPlaceholder: "demo@promptforge.dev",
      submit: "Generate reset link",
      submitting: "Generating...",
      preview: "Local preview link:"
    },
    resetPassword: {
      title: "Create a new password",
      description: "Choose a new password to regain access to your PromptForge workspace.",
      password: "New password",
      passwordPlaceholder: "A stronger password",
      submit: "Update password",
      submitting: "Updating..."
    }
  },
  commandPalette: {
    button: "Search prompts, datasets and projects",
    title: "Command palette",
    placeholder: "Find prompts, projects and datasets...",
    empty: "Type to search your workspace."
  },
  userMenu: {
    label: "Workspace profile",
    settings: "Settings",
    playground: "Open playground",
    admin: "Admin panel",
    signOut: "Sign out",
    signingOut: "Signing out..."
  },
  dashboard: {
    eyebrow: "Workspace overview",
    title: "Welcome back, {name}",
    description:
      "Track prompt momentum, recent activity, model usage and quick access to the flows you use every day.",
    openPlayground: "Open playground",
    newPromptFlow: "New prompt flow",
    guestBadge: "Guest demo",
    guestMessage:
      "This workspace is read-only. Sign in or create an account to persist changes.",
    onboardingBadge: "Onboarding",
    onboardingTitle: "Finish your setup in two minutes",
    onboardingDescription:
      "Update your profile, create your first prompt and open the playground. PromptForge will keep every version and run from there.",
    updateProfile: "Update profile",
    createFirstPrompt: "Create first prompt",
    metrics: {
      recentPrompts: {
        label: "Recent prompts",
        helper: "Most recently updated prompts in your workspace."
      },
      runs: {
        label: "Prompt runs",
        helper: "Saved executions from the playground and evals."
      },
      datasets: {
        label: "Datasets",
        helper: "Test suites ready for repeatable evaluations."
      },
      shares: {
        label: "Public shares",
        helper: "Snapshots currently available in the gallery."
      }
    },
    recentPromptsEyebrow: "Recent prompts",
    recentPromptsTitle: "Continue where you left off",
    viewProjects: "View projects"
  },
  activityFeed: {
    eyebrow: "Activity",
    title: "Recent momentum",
    kinds: {
      "prompt.created": "Prompt created",
      "run.completed": "Run completed",
      "eval.completed": "Evaluation completed",
      "prompt.shared": "Prompt shared",
      "dataset.created": "Dataset created"
    }
  },
  usageChart: {
    eyebrow: "Model usage",
    title: "Execution mix",
    empty: "Your model usage will appear here after the first runs land."
  },
  projects: {
    eyebrow: "Projects",
    title: "Structure the forge",
    description:
      "Projects and collections keep prompts, experiments and evals grouped by real product surfaces.",
    createProjectTitle: "Create project",
    createProjectDescription: "Group prompts, runs and evals under a focused initiative.",
    createCollectionTitle: "Create collection",
    createCollectionDescription: "Collections keep prompts organized inside a project.",
    projectName: "Project name",
    accentColor: "Accent color",
    projectDescription: "Description",
    collectionName: "Collection name",
    collectionDescription: "Description",
    projectSelect: "Project",
    noProjectOption: "No project",
    createProject: "Create project",
    creatingProject: "Creating...",
    createCollection: "Create collection",
    creatingCollection: "Creating...",
    projectNamePlaceholder: "Support copilots",
    accentPlaceholder: "cyan",
    projectDescriptionPlaceholder: "Describe the goal, users and prompt direction.",
    collectionNamePlaceholder: "Escalations",
    collectionDescriptionPlaceholder: "Short description for this bucket.",
    promptsCount: "{count} prompts",
    collectionsCount: "{count} collections"
  },
  projectDetail: {
    eyebrow: "Project detail",
    action: "Run project prompt",
    promptsTitle: "Prompts in this project",
    collectionsTitle: "Collections",
    collectionPromptCount: "{count} prompts"
  },
  promptsPage: {
    eyebrow: "Prompt library",
    title: "Craft prompts with structure",
    description:
      "Create, organize, favorite and publish prompts with versioning and collections baked into the workflow."
  },
  promptsBoard: {
    createTitle: "Create prompt",
    createDescription: "Start from scratch and save the first version instantly.",
    title: "Title",
    summary: "Summary",
    project: "Project",
    collection: "Collection",
    systemPrompt: "System prompt",
    userPrompt: "User prompt",
    tags: "Tags",
    temperature: "Temperature",
    maxTokens: "Max tokens",
    publish: "Publish to the public gallery",
    create: "Save prompt",
    creating: "Creating...",
    titlePlaceholder: "Crisis recovery concierge",
    summaryPlaceholder: "High-empathy support response for failed deliveries.",
    userPromptPlaceholder: "Write the user-facing prompt here.",
    tagsPlaceholder: "support, production",
    noProjectOption: "No project",
    noCollectionOption: "No collection",
    filterTitle: "Filter library",
    filterDescription: "Search by title, summary, tags or project name.",
    searchPlaceholder: "Search prompts...",
    favoritesOnly: "Favorites only",
    results: "{count} prompts match your current filters.",
    emptyTitle: "No prompts match this filter",
    emptyDescription: "Try broadening the query or create a new prompt to populate the library.",
    open: "Open"
  },
  favoriteButton: {
    idle: "Favorite",
    active: "Favorited"
  },
  promptDetail: {
    eyebrow: "Prompt workbench",
    description:
      "Edit the active prompt, preserve every meaningful change as a version, publish snapshots and inspect run history."
  },
  promptWorkbench: {
    changeNote: "Change note",
    changeNotePlaceholder: "What changed in this version?",
    publicGallery: "Visible in the public gallery",
    saveVersion: "Save new version",
    savingVersion: "Saving...",
    duplicate: "Duplicate",
    delete: "Delete",
    sharingTitle: "Sharing and export",
    sharingDescription:
      "Publish snapshots, copy Markdown or export the full prompt payload for APIs and documentation.",
    copyPrompt: "Copy prompt",
    copyPayload: "Copy API payload",
    copyMarkdown: "Copy as Markdown",
    snapshotTitle: "Create public snapshot",
    snapshotButton: "Create share link",
    snapshotCreating: "Creating...",
    snapshotTitlePlaceholder: "Snapshot title",
    snapshotSummaryPlaceholder: "Summary",
    snapshotExcerptPlaceholder: "Output excerpt",
    includeInGallery: "Include in the public gallery",
    versionDiffTitle: "Version diff",
    versionDiffDescription: "Compare the two most recent versions line by line.",
    versionDiffEmpty: "Save another version to unlock diffs.",
    versionTimelineTitle: "Version timeline",
    restore: "Restore",
    runHistoryTitle: "Run history"
  },
  versionDiff: {
    type: "Type",
    content: "Content"
  },
  playgroundPage: {
    eyebrow: "Playground",
    title: "Compare outputs with intent",
    description:
      "Run the same prompt payload across multiple providers, inspect latency and token cost, and keep a saved execution history."
  },
  playground: {
    editorTitle: "Prompt editor",
    editorDescription: "Tune system instructions, user prompt and generation parameters.",
    loadPrompt: "Load from saved prompt",
    temperature: "Temperature",
    systemPrompt: "System prompt",
    userPrompt: "User prompt",
    comparisonTitle: "Comparison lanes",
    comparisonDescription: "Run two providers side by side with the same payload.",
    lane: "Lane {lane}",
    provider: "Provider",
    model: "Model",
    run: "Run side-by-side comparison",
    running: "Running comparison...",
    copyOutput: "Copy output",
    emptyTitle: "No comparison yet",
    emptyDescription:
      "Select two providers, tweak the prompt and run the playground to compare outputs side by side."
  },
  datasetsPage: {
    eyebrow: "Eval datasets",
    title: "Stress-test prompts with repeatable inputs",
    description:
      "Create datasets, score outputs and export results for deeper analysis outside the product."
  },
  datasets: {
    createTitle: "Create dataset",
    createDescription: "Build eval suites with real inputs and expected outputs.",
    runTitle: "Run eval",
    runDescription: "Choose a dataset and prompt, then score outputs row by row.",
    datasetName: "Dataset name",
    description: "Description",
    datasetPlaceholder: "Support tone benchmark",
    descriptionPlaceholder: "Describe what this dataset validates.",
    addRow: "Add row",
    saveDataset: "Save dataset",
    rowLabelPlaceholder: "Row label",
    inputPlaceholder: "Input",
    expectedOutputPlaceholder: "Expected output",
    notesPlaceholder: "Notes",
    selectDataset: "Dataset",
    selectPrompt: "Prompt",
    provider: "Provider",
    model: "Model",
    runEval: "Run evaluation",
    runningEval: "Running eval...",
    rowsReady: "{count} dataset rows ready for execution.",
    evalRunsCount: "{count} eval runs",
    caseLabel: "Case {index}",
    createFirst: "Create a dataset first to unlock eval runs.",
    exportJson: "Export JSON",
    exportCsv: "Export CSV",
    tableRow: "Row",
    tableExpected: "Expected output",
    tableNotes: "Notes",
    scoreNote: "Reviewed manually."
  },
  runsPage: {
    eyebrow: "Execution history",
    title: "Inspect every run",
    description:
      "Trace prompt executions, compare outputs over time and review evaluation batches with saved scores.",
    playgroundRuns: "Playground runs",
    evalRuns: "Eval runs"
  },
  settingsPage: {
    eyebrow: "Settings",
    title: "Profile and local configuration",
    description:
      "Update your public identity, confirm your session mode and keep your local provider setup visible at a glance."
  },
  settings: {
    profileTitle: "Profile",
    profileDescription: "Your public identity across workspaces and shared snapshots.",
    name: "Name",
    username: "Username",
    headline: "Headline",
    bio: "Bio",
    headlinePlaceholder: "Prompt engineer · product-minded builder",
    bioPlaceholder: "Tell collaborators what you build and how you like to work.",
    update: "Update profile",
    updating: "Saving...",
    localSetupTitle: "Local setup",
    localSetupMock: "Mock Studio works without keys and is ideal for demos, screenshots and local testing.",
    localSetupProviders:
      "Configure OPENAI_BASE_URL, OPENAI_API_KEY or OLLAMA_BASE_URL to unlock real providers.",
    productivityTitle: "Productivity",
    commandPalette: "Command palette",
    sessionMode: "Session mode"
  },
  adminPage: {
    eyebrow: "Admin",
    title: "Moderation and system health",
    description:
      "Review public prompts, resolve reports, manage roles and keep the gallery safe for open collaboration."
  },
  admin: {
    users: "Users",
    reports: "Reports",
    publicPrompts: "Public prompts",
    systemMetrics: {
      workspaces: "Workspaces",
      runs: "Runs",
      publicPrompts: "Public prompts",
      flaggedPrompts: "Flagged prompts"
    },
    reportedBy: "Reported by {name}",
    anonymous: "anonymous",
    resolve: "Resolve",
    restorePrompt: "Restore prompt",
    hidePrompt: "Hide prompt",
    byAuthor: "by {name}",
    workspacesCount: "{count} workspaces",
    reportsCount: "{count} reports"
  },
  galleryPage: {
    eyebrow: "Public gallery",
    title: "Prompt showcases worth sharing",
    description:
      "Browse public snapshots, remix strong prompt structures and discover how others evaluate model behavior."
  },
  gallery: {
    byAuthor: "by {name} · {views} views",
    copyLink: "Copy link"
  },
  docsPage: {
    eyebrow: "Docs",
    title: "Understand the architecture fast",
    description:
      "A compact product overview for contributors who want to navigate the codebase before diving into the README.",
    guideBadge: "Guide",
    sections: [
      {
        title: "How it works",
        body:
          "PromptForge stores prompts, versions, runs and eval datasets in Prisma. The playground uses a provider adapter registry so you can switch between mock, OpenAI-compatible and local Ollama models."
      },
      {
        title: "Local-first by default",
        body:
          "SQLite plus the mock provider make the whole stack usable without external services. Add credentials only when you want live comparisons."
      },
      {
        title: "Open source ready",
        body:
          "The repository includes CI, tests, seed data, GitHub templates and a polished README so contributors can clone, run and start shipping immediately."
      }
    ]
  },
  notFound: {
    title: "That prompt trail went cold.",
    description:
      "The page you requested does not exist, was hidden by moderation or was moved into another part of the workspace."
  },
  sharePage: {
    copyShareLink: "Copy share link",
    copyPrompt: "Copy prompt",
    systemPrompt: "System prompt",
    userPrompt: "User prompt",
    snapshotExcerpt: "Snapshot excerpt"
  },
  toasts: {
    copiedToClipboard: "Copied to clipboard.",
    comparisonComplete: "Comparison complete.",
    evaluationComplete: "Evaluation completed.",
    demoReady: "Demo workspace ready.",
    signedOut: "Signed out."
  }
} as const satisfies MessageSchema;

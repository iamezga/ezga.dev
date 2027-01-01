export type Lang = "es" | "en";

export interface ProjectHighlight {
    lead: string;
    text: string;
}

export interface ProjectApiArea {
    area: string;
    exports: string;
}

export interface ProjectCompatRow {
    family: string;
    behavior: string;
}

export interface ProjectDiagram {
    type: "mermaid";
    code: string;
    foot?: string;
}

export interface ProjectBlock {
    title: string;
    tab?: string;
    body?: string;
    items?: string[];
    code?: { name: string; code: string }[];
    diagram?: ProjectDiagram;
    table?: { columns: string[]; rows: string[][] };
}

export interface ProjectJump {
    label: string;
    id: string;
}

export interface ProjectRadialDiagram {
    center: string;
    centerSub?: string;
    rotation?: number;
    nodes: { label: string; sub?: string }[];
}

export interface ProjectFlowDiagram {
    request: string;
    auth: string;
    authSub?: string;
    guard: string;
    guardSub?: string;
    useCase: string;
    useCaseSub?: string;
    schema: string;
    schemaSub?: string;
    isolation: string;
    isolationSub?: string;
}

export interface ProjectMetric {
    value: string;
    label: string;
}

export interface ProjectAdr {
    title: string;
    problem: string;
    decision: string;
    tradeoff: string;
}

export interface ProjectSimScenario {
    id: string;
    method: string;
    path: string;
    title: string;
    desc?: string;
    headers: { name: string; value: string }[];
    body: string;
    steps: string[];
    responseStatus: number;
    responseStatusText: string;
    responseBody: string;
    errorStatus?: number;
    errorStatusText?: string;
    errorBody?: string;
}

export interface ProjectDomain {
    name: string;
    desc: string;
    href?: string;
}

export interface ProjectDeepLink {
    label: string;
    url: string;
}

export interface ProjectCard {
    title: string;
    desc: string;
    longDesc?: string;
    kind?: string;
    url?: string;
    npmUrl?: string;
    docsUrl?: string;
    frontUrl?: string;
    featured?: boolean;
    snippet?: string;
    snippetName?: string;
    cardDiagram?: string | ProjectRadialDiagram | { flow: ProjectFlowDiagram };
    metrics?: ProjectMetric[];
    lifecycleDiagram?: boolean;
    adrs?: ProjectAdr[];
    simulator?: ProjectSimScenario[];
    domains?: ProjectDomain[];
    modules?: ProjectDomain[];
    deepLinks?: ProjectDeepLink[];
    installCmd?: string;
    api?: ProjectApiArea[];
    compat?: ProjectCompatRow[];
    examples?: { name: string; code: string }[];
    blocks?: ProjectBlock[];
    factsTitle?: string;
    highlights?: ProjectHighlight[];
    facts?: { k: string; v: string }[];
    roadmap?: string[];
    tags?: string[];
    jumps?: ProjectJump[];
    tabs?: Record<string, string>;
    decimalDiagram?: boolean;
    playground?: boolean;
    closingNote?: string;
}

export const translations = {
    "es": {
        "nav": {
            "skip": "Saltar al contenido",
            "about": "Sobre mí",
            "stack": "Stack",
            "projects": "Proyectos",
            "contact": "Contacto"
        },
        "hero": {
            "eyebrow": "Disponible para nuevos proyectos",
            "greeting": "Hola, soy",
            "nameFirst": "Ezequiel",
            "nameLast": "Garay",
            "roles": [
                "Fullstack Developer",
                "Backend-Leaning Fullstack"
            ],
            "desc": "Diseño y construyo sistemas backend robustos y productos end-to-end. 6 años convirtiendo ideas en software que funciona en producción.",
            "ctaProjects": "Ver proyectos",
            "ctaContact": "Contactar",
            "stats": [
                {
                    "num": "6+",
                    "lbl": "años de experiencia"
                }
            ]
        },
        "about": {
            "index": "01",
            "title": "Sobre mí",
            "cardRole": "Fullstack Developer",
            "facts": [
                {
                    "k": "Ubicación",
                    "v": "Barcelona, España"
                },
                {
                    "k": "Rol",
                    "v": "Fullstack Developer"
                },
                {
                    "k": "Enfoque",
                    "v": "Backend & Arquitectura"
                },
                {
                    "k": "Pasión extra",
                    "v": "Trompeta"
                }
            ],
            "p1": "Soy de Santiago del Estero, Argentina, y vivo en Barcelona desde 2017. Más allá del código, soy músico: toco la trompeta desde muy pequeño, una disciplina que me enseñó el valor de la constancia, la escucha y el trabajo en equipo.",
            "p2": "Empecé a programar por pura curiosidad y como hobby, hasta que las horas frente al editor dejaron claro que había encontrado mi vocación profesional.",
            "p3": "Hoy cuento con más de 6 años de experiencia diseñando arquitectura, lógica de negocio y sistemas backend escalables. Aunque el backend es mi terreno favorito, en cada etapa he trabajado como fullstack — asumiendo productos completos de punta a punta, desde el modelo de datos hasta la interfaz final.",
            "p4": "Me motiva resolver problemas complejos con soluciones simples, optimizar procesos críticos y seguir aprendiendo cada día.",
            "expTitle": "Experiencia",
            "visitSite": "Visitar sitio",
            "exp": [
                {
                    "period": "2024 — Presente",
                    "role": "Lead Backend & Systems Developer",
                    "org": "Grupo Konector",
                    "url": "https://konector.com/",
                    "dateRange": "Mar 2024 – Presente",
                    "desc": "Único desarrollador a cargo de la arquitectura, bases de datos, servicios backend e interfaces de gestión de la división energética del grupo. Diseño y mantengo las APIs REST principales, motores de precios, portales web y pipelines de automatización que alimentan múltiples plataformas desarrolladas por otros equipos del grupo (Solve The X y SucaSuc).",
                    "hits": [
                        {
                            "lead": "Comparador de energía y motor de precios:",
                            "text": "Rediseño de la arquitectura del motor centralizado de comparación de tarifas y las consultas de base de datos, reduciendo los tiempos de respuesta un **96%** (20x más rápido) y el procesamiento de cargas masivas de tarifas un **90%** en todas las marcas del grupo."
                        },
                        {
                            "lead": "Modernización de API, seguridad y observabilidad:",
                            "text": "Refactorización de la API REST principal bajo un estándar JSON estricto, implementando control de acceso basado en roles (RBAC), auditoría de peticiones por consumidor y colas resilientes de sincronización con el CRM con reintentos automáticos."
                        },
                        {
                            "lead": "Scraping automatizado y sincronización ERP:",
                            "text": "Desarrollo de servicio de scraping con TypeScript y Puppeteer desplegado vía CI/CD en AWS EC2 (Dokku) y S3 para extraer cláusulas legales y sincronizar estados de contratos con Microsoft Business Central durante una migración en producción sin interrupciones del servicio."
                        },
                        {
                            "lead": "Portales comerciales y cumplimiento normativo:",
                            "text": "Desarrollo y mantenimiento de interfaces frontend para agentes comerciales, paneles de backoffice, flujos de firma digital de contratos (SMS/email) y módulos automatizados de anonimización de datos (RGPD/LOPD) para los departamentos legal y de RRHH."
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "PHP",
                        "Node.js",
                        "React",
                        "Svelte",
                        "SQL",
                        "MongoDB",
                        "Redis",
                        "Puppeteer",
                        "AWS (EC2 / S3)",
                        "Dokku",
                        "GitHub Actions",
                        "Sentry",
                        "Grafana"
                    ],
                    "milestone": false
                },
                {
                    "period": "2021 — 2024",
                    "role": "Fullstack Developer",
                    "org": "Solve The X",
                    "url": "https://solvethex.com/",
                    "dateRange": "Sep 2021 – Mar 2024",
                    "desc": "Agencia de desarrollo de software dentro del Grupo Konector, dedicada a la creación de plataformas web a medida y APIs REST para distintas empresas del ecosistema del grupo.",
                    "hits": [
                        {
                            "lead": "Plataforma financiera central:",
                            "text": "Lideré el desarrollo end-to-end (API REST y frontend de backoffice) de un sistema de gestión de créditos que cubría alta de clientes, concesión de préstamos, gestión de cobros, liquidaciones y control de inventario de bienes en garantía."
                        },
                        {
                            "lead": "Cumplimiento y reportes:",
                            "text": "Construí pipelines automatizados de reportes y documentación para auditorías financieras y control regulatorio, junto con una wiki interna sobre procesos de negocio y estándares operativos."
                        },
                        {
                            "lead": "Gestión de incidencias:",
                            "text": "Diseño y mantenimiento de módulos de seguimiento de incidencias y herramientas internas para agilizar la operativa diaria entre distintas unidades de negocio."
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js",
                        "Vue",
                        "Svelte",
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Sentry"
                    ],
                    "milestone": false
                },
                {
                    "period": "2021",
                    "role": "Fullstack Developer",
                    "org": "Coometas",
                    "url": "https://coometas.com/",
                    "dateRange": "Feb 2021 – Sep 2021",
                    "desc": "Plataforma de impacto social que conecta ONGs, comercios locales y familias vulnerables para digitalizar la ayuda alimentaria mediante bonos móviles. Como único desarrollador del equipo, asumí la ejecución técnica tanto de la app móvil como del backoffice de gestión.",
                    "hits": [
                        {
                            "lead": "Motor de bonos digitales:",
                            "text": "Desarrollé un sistema de bonos digitales que permitía a los beneficiarios canjear paquetes de alimentos directamente en comercios de proximidad; una funcionalidad clave que adaptó la plataforma a las necesidades de las ONGs y se convirtió en su modelo de negocio principal."
                        },
                        {
                            "lead": "App móvil multiplataforma:",
                            "text": "Construcción y mantenimiento de la aplicación para iOS y Android con React Native, integrando Stripe para la gestión de pagos."
                        },
                        {
                            "lead": "Backoffice de gestión:",
                            "text": "Desarrollo del panel web de administración en PHP, Vue y SQL para gestionar comercios adheridos, distribución de ayudas y operativa de usuarios."
                        }
                    ],
                    "tags": [
                        "React Native",
                        "PHP",
                        "Vue",
                        "SQL",
                        "Stripe"
                    ],
                    "milestone": false
                },
                {
                    "period": "2017 — 2020",
                    "role": "De hobby a profesión",
                    "org": "Formación autodidacta & Bootcamp intensivo",
                    "url": "",
                    "dateRange": "2017 – 2020",
                    "desc": "Tras años aprendiendo programación de forma autodidacta en mi tiempo libre, decidí dar el salto profesional en Barcelona mediante un programa intensivo de ingeniería de software de 7 meses a tiempo completo (9h diarias).",
                    "hits": [
                        {
                            "lead": "Inmersión práctica intensiva:",
                            "text": "Desarrollo de más de 60 proyectos basados en casos reales de negocio, abarcando arquitectura web, diseño de bases de datos relacionales y no relacionales, y múltiples lenguajes de programación."
                        },
                        {
                            "lead": "Mentalidad de ingeniería:",
                            "text": "Consolidación de fundamentos sólidos en estructuras de datos, control de versiones, buenas prácticas de código y resolución autónoma de problemas antes de incorporarme al sector profesional."
                        }
                    ],
                    "tags": [
                        "JavaScript",
                        "TypeScript",
                        "Node.js",
                        "PHP",
                        "SQL",
                        "MongoDB",
                        "Git"
                    ],
                    "milestone": false
                }
            ]
        },
        "stack": {
            "index": "02",
            "title": "Stack & Habilidades",
            "groups": [
                {
                    "name": "Core",
                    "items": [
                        "Node.js",
                        "TypeScript",
                        "JavaScript",
                        "PHP"
                    ]
                },
                {
                    "name": "Frontend",
                    "items": [
                        "React",
                        "Vue",
                        "React Native"
                    ]
                },
                {
                    "name": "Datos",
                    "items": [
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Cassandra"
                    ]
                },
                {
                    "name": "Infra & Tools",
                    "items": [
                        "AWS",
                        "Docker",
                        "Dokku",
                        "Git"
                    ]
                },
                {
                    "name": "AI-Native",
                    "items": [
                        "Devin",
                        "Claude",
                        "GitHub Copilot",
                        "Cursor"
                    ]
                },
                {
                    "name": "Observabilidad",
                    "items": [
                        "Sentry",
                        "Grafana",
                        "Axiom"
                    ]
                }
            ]
        },
        "projects": {
            "index": "03",
            "title": "Proyectos",
            "soon": "Próximamente",
            "view": "Ver proyecto",
            "back": "Volver a proyectos",
            "overview": "Sobre el proyecto",
            "api": "API pública",
            "compat": "Compatibilidad",
            "examples": "Ejemplos de uso",
            "highlights": "Puntos clave",
            "conventions": "Convenciones y estándares",
            "roadmap": "Roadmap",
            "copy": "Copiar",
            "copied": "¡Copiado!",
            "docsCta": "Explorar documentación completa",
            "githubCta": "Ver en GitHub",
            "nextProject": "Siguiente proyecto",
            "prevProject": "Anterior",
            "privateRepoNote": "Código fuente privado · Arquitectura y contratos documentados públicamente",
            "links": {
                "github": "GitHub",
                "npm": "npm",
                "docs": "Documentación",
                "front": "Front-end"
            },
            "caseStudy": {
                "requestFlow": "Ciclo de vida de la request",
                "adrs": "Decisiones de ingeniería & trade-offs",
                "simulator": "Inspector de contratos",
                "request": "Request",
                "pipeline": "Pipeline de ejecución",
                "response": "Response",
                "simulateError": "Simular error",
                "success": "Éxito",
                "domains": "Dominios y flujos core",
                "deepLinks": "Documentación",
                "copyJson": "Copiar JSON",
                "problem": "Problema",
                "decision": "Decisión",
                "tradeoff": "Trade-off",
                "deepDive": "Deep Dive: diagramas de arquitectura & flujos",
                "decimalEngine": "Motor decimal & pipeline de cálculo",
                "liveCalculator": "Calculadora financiera en vivo",
                "modules": "Módulos & compatibilidad Excel",
                "tabs": {
                    "architecture": "Capas & Clean Architecture",
                    "tenancy": "Auth, RBAC & Tenancy",
                    "comms": "Billing, Webhooks & Jobs",
                    "data": "Modelo de Datos"
                },
                "playground": {
                    "params": "Parámetros",
                    "results": "Resultados",
                    "code": "Código TypeScript",
                    "copyCode": "Copiar código",
                    "calculate": "Calcular",
                    "calculating": "Calculando…",
                    "tabs": {
                        "xirr": "XIRR · TIR con fechas",
                        "loan": "Préstamo & amortización",
                        "tbill": "Letras del Tesoro"
                    },
                    "xirr": {
                        "initial": "Inversión inicial",
                        "flowsTitle": "Flujos de caja",
                        "flowPrefix": "Flujo",
                        "discount": "Tasa de descuento XNPV (%)",
                        "irrLabel": "TIR anualizada · XIRR",
                        "npvLabel": "Valor presente neto · XNPV"
                    },
                    "loan": {
                        "principal": "Capital",
                        "rate": "Tasa anual (%)",
                        "term": "Plazo (meses)",
                        "payment": "Cuota mensual",
                        "firstInterest": "Interés · mes 1",
                        "firstPrincipal": "Capital · mes 1",
                        "lastInterest": "Interés · último mes",
                        "lastPrincipal": "Capital · último mes",
                        "schedule": "Cuadro de amortización — primeros 5 períodos",
                        "colPeriod": "Período",
                        "colPayment": "Pago",
                        "colPrincipal": "Capital",
                        "colInterest": "Interés",
                        "colBalance": "Saldo"
                    },
                    "tbill": {
                        "tenor": "Vencimiento",
                        "months": "meses",
                        "settlement": "Liquidación",
                        "price": "Precio (por 100)",
                        "basis": "base 360",
                        "disc": "Tasa de descuento",
                        "inv": "Rentabilidad inversión",
                        "mm": "Rentabilidad money market",
                        "priceWarning": "Precio por 100 inválido para letras al descuento — debe ser mayor que 0 y menor que 100."
                    }
                },
                "jumps": [
                    {
                        "label": "01 · Flujo de Petición",
                        "id": "request-flow"
                    },
                    {
                        "label": "02 · Decisiones (ADRs)",
                        "id": "adrs"
                    },
                    {
                        "label": "03 · Simulador API",
                        "id": "inspector"
                    },
                    {
                        "label": "04 · Dominios",
                        "id": "domains"
                    },
                    {
                        "label": "05 · Deep Dive",
                        "id": "deep-dive"
                    }
                ]
            },
            "cards": [
                {
                    "title": "Multi-tenant SaaS (API)",
                    "kind": "Plantilla backend multi-tenant · Clean Architecture",
                    "desc": "Core backend de nivel producción para productos SaaS B2B. Diseñado bajo Clean Architecture con aislamiento estricto de datos por tenant, motor de permisos granular, idempotencia en pagos y +170 casos de uso desacoplados.",
                    "longDesc": "Multi-tenant SaaS (API) es una arquitectura base de API backend para TypeScript construida sobre Clean Architecture, diseñada como base de aplicaciones SaaS multi-tenant en producción. Cada dominio es un módulo con manifiesto propio, casos de uso con contratos estables y repositorios con bindings explícitos por proveedor — el wiring se valida al arrancar y falla rápido ante configuraciones ambiguas.\n\nEl sistema implementa aislamiento multi-tenant estructural (organizationId + assertTenantScope), RBAC con permisos por scope y techo de delegación, sesiones JWT con contexto cacheado en Redis, billing con Stripe (webhook idempotente, read models y resync de sesiones sin re-login) y webhooks salientes vía outbox durable con firma HMAC-SHA256 y catálogo de eventos exportables.\n\nLa calidad es verificable: **~330 archivos de test y ~2.900 casos al 100% de cobertura** ejecutándose contra el wiring real sin servicios externos, OpenAPI generado desde las mismas reglas de validación que enforce la API, una colección Bruno y un sitio de documentación VitePress servido en /docs.",
                    "docsUrl": "https://api--ts-template.ezga.dev/docs/",
                    "frontUrl": "https://multitenant-react-template.ezga.dev/",
                    "featured": true,
                    "snippet": "export class TaskCreateUseCase extends UseCase<TaskCreateJobInterface> {\n  static readonly permission = 'task.create'\n\n  public async run(job) {\n    // pure business logic — Job in, result out\n  }\n}",
                    "snippetName": "TaskCreateUseCase.ts",
                    "cardDiagram": {
                        "flow": {
                            "request": "Request",
                            "auth": "Auth / Tenant",
                            "authSub": "resolver · org scope",
                            "guard": "RBAC Guard",
                            "guardSub": "plan · permissions",
                            "useCase": "Use Case",
                            "useCaseSub": "+170 stable IDs",
                            "schema": "Shared Schema",
                            "schemaSub": "Postgres · Prisma",
                            "isolation": "row-level isolation — every query filters by organizationId",
                            "isolationSub": "assertTenantScope guards every resource"
                        }
                    },
                    "blocks": [
                        {
                            "title": "Arquitectura en capas",
                            "tab": "architecture",
                            "body": "Clean Architecture estricta: `modules/` (dominios) depende de `lib/` y `core`, nunca de `http/`. Cada dominio es un módulo con manifiesto propio que declara `kind`, `audience` (tenant | platform | internal) y `consumes` — las dependencias cross-módulo están declaradas y validadas en arranque. Los ~170 use cases se registran por ID estable en `applicationManifest`, así que HTTP, OpenAPI, workers y frontend resuelven por ID: renombrar una clase nunca rompe el contrato.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart LR\n    subgraph tenant[\"Tenant domain modules\"]\n        auth[auth] --> user[user]\n        auth --> organization\n        auth --> membership\n        auth --> billing\n        auth --> module\n        membership[membership] --> role[role]\n        membership --> organization\n        membership --> billing\n        membership --> permission[permission]\n        membership --> user\n        membership --> module\n        organization[organization] --> membership\n        organization --> billing\n        organization --> module\n        role --> permission\n        role --> organization\n        role --> module\n        billing[billing] --> membership\n        billing --> organization\n        team[team] --> membership\n        workspace[workspace] --> module\n        access[access] --> membership\n        access --> team\n        access --> workspace\n        access --> notes[notes]\n        notes --> workspace\n        connections[connections] --> organization\n        connections --> workspace\n    end\n    subgraph platform[\"Platform modules (system.*)\"]\n        sysaccess[system.access] --> membership\n        sysaccess --> organization\n        sysaccess --> role\n        sysaccess --> permission\n        sysaccess --> module\n        systenants[system.tenants] --> organization\n        syscatalog[system.catalog] --> permission\n        syscatalog --> organization\n        sysaudit[system.audit] -.-> audit[audit]\n        sysbilling[system.billing] -.-> billing\n    end\n    infra[saga · session] -.-> tenant",
                                "foot": "los módulos tenant solo consumen repositorios declarados en `consumes`"
                            },
                            "items": [
                                "Los repositorios se registran con bindings explícitos por proveedor (`{ key, provider, create }`); `repositoryManager` instancia exactamente uno — cero o ambiguos fallan en startup.",
                                "El acceso cross-módulo fuera de `consumes` lanza error en runtime: un use case recibe un repository manager con scope limitado a sus propias claves.",
                                "El spec OpenAPI se genera desde las mismas reglas fastest-validator que enforce la API — la documentación no puede divergir de la validación real."
                            ]
                        },
                        {
                            "title": "Modelo de acceso: RBAC + ACL",
                            "tab": "tenancy",
                            "body": "El sistema combina tres mecanismos de autorización que se evalúan en capas, cada uno documentado como ADR.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart TD\n    P[\"Permission<br/>scope: GLOBAL | OWNER | TENANT | SYSTEM | USER\"]\n    RP[\"RolePermission<br/>(role baseline)\"]\n    MP[\"MembershipPermission<br/>(per-membership override)\"]\n    R[\"Role<br/>type: custom | template | system<br/>organizationId NULL = catalog\"]\n    M[\"Membership\"]\n\n    P --> RP --> R --> M\n    P --> MP --> M\n\n    M -.->|\"+ all active GLOBAL perms<br/>(implicit, never stored)\"| P\n    M -.->|\"owner-ness derived:<br/>role.key='owner' + type template/system\"| R",
                                "foot": "los permisos GLOBAL son implícitos; la ownership se deriva del rol"
                            },
                            "items": [
                                "**RBAC por scopes** — `Permission.scope` es `GLOBAL | OWNER | TENANT | SYSTEM | USER`: GLOBAL es implícito para toda membership (nunca almacenado), OWNER nunca es delegable, y la ownership se deriva del rol (`key='owner'`), no de un flag en Membership.",
                                "**Techo de delegación** — un actor solo puede otorgar permisos dentro de su propio set resuelto; `delegationCeiling` bloquea OWNER/USER en baselines y overrides.",
                                "**ACLs jerárquicos** — `ResourceAccess` con modos `allow` (allow-list cerrada) y `restrict` (techo que solo estrecha), evaluados sobre la cadena de ancestros del recurso: el acceso efectivo solo puede reducirse hacia abajo. Postura default-open, owners bypasean, y las denegaciones devuelven 404 para no filtrar existencia.",
                                "**Gating por plan y módulo** — `moduleKeys`/`moduleDenials` se snapshotan en la sesión Redis al login; `moduleGuard` responde 403 con `denialReason` (`plan | permission | module_inactive`)."
                            ]
                        },
                        {
                            "title": "Identidad y tenants",
                            "tab": "tenancy",
                            "body": "El núcleo identitario modela la tenancy como agregados: un `User` tiene `Membership`s dentro de `Organization`s; cada membership se clasifica con `MembershipType`, recibe un `Role` del catálogo de plataforma y puede llevar `MembershipPermission` overrides. Las `Session` ligan user+membership y cachean el contexto en Redis; las `Invitation` se crean por email y solo activan la cuenta al aceptar.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "erDiagram\n    User ||--o{ Membership : \"has\"\n    Organization ||--o{ Membership : \"employs\"\n    Organization ||--o{ OrganizationType : \"typed as\"\n    MembershipType ||--o{ Membership : \"classifies\"\n    Membership }o--|| Role : \"assigned\"\n    Role ||--o{ RolePermission : \"baseline\"\n    Permission ||--o{ RolePermission : \"granted by\"\n    Membership ||--o{ MembershipPermission : \"overrides\"\n    Permission ||--o{ MembershipPermission : \"overridden by\"\n    Membership ||--o{ Session : \"authenticates\"\n    User ||--o{ Session : \"owns\"\n    Organization ||--o{ Invitation : \"receives\"\n    User ||--o{ Invitation : \"sent by\"",
                                "foot": "esquema de identidad y tenancy"
                            },
                            "items": [
                                "La tenancy es estructural: `organizationId` + `assertTenantScope` como primera sentencia de cada use case con scope de org.",
                                "Los permisos GLOBAL son implícitos (nunca persistidos) y OWNER no es delegable — la ownership se deriva del rol.",
                                "Todo cambio de rol o permisos llama a `refreshMembershipSessionContexts`: las sesiones activas se actualizan sin re-login."
                            ]
                        },
                        {
                            "title": "Conexiones B2B",
                            "tab": "tenancy",
                            "body": "La colaboración cross-tenant funciona como módulo satélite `connections` sin debilitar el aislamiento: `OrganizationConnection` direccional (requester→provider, encontrada por `slug` de la org) con ciclo `PENDING → ACTIVE → {SUSPENDED, REVOKED, DECLINED}`, y `SharedContainer` como grant read-only de un `Container` más todo su subárbol — el share ES el grant, las ACLs del provider no aplican a los consumidores.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart LR\n    subgraph OrgA[\"Requester org (consumer)\"]\n        UA[\"member with<br/>connections.* permission\"]\n    end\n    subgraph OrgB[\"Provider org (owner of the data)\"]\n        UB[\"member with<br/>connections.* permission\"]\n        C[\"Container + subtree<br/>(containers, items)\"]\n    end\n    CONN[\"OrganizationConnection<br/>PENDING → ACTIVE\"]\n    SHARE[\"SharedContainer<br/>(the grant)\"]\n\n    UA -->|\"request by org slug\"| CONN\n    UB -->|\"accept / decline\"| CONN\n    UB -->|\"share container\"| SHARE\n    SHARE -.->|\"read-only\"| UA\n    SHARE --- C",
                                "foot": "autorización por request, sin caché — revocar corta el acceso en la siguiente llamada"
                            },
                            "items": [
                                "Los eventos de ciclo de vida emiten una vez por parte con `audienceOrganizationId`, así que ambas organizaciones los reciben en su propio stream de webhooks.",
                                "`SHARED_B2B` queda como valor reservado no escribible del enum de visibilidad — `SharedContainer` es el único mecanismo B2B."
                            ]
                        },
                        {
                            "title": "Modelo de datos",
                            "tab": "data",
                            "body": "Postgres vía Prisma como fuente de verdad transaccional, Redis para sesiones y caché de grants, MongoDB como provider opcional de auditoría (elegido por `AUDIT_PROVIDER`). El workspace es un motor polimórfico `ItemType → Container → Item`: `ItemType` define `fieldSchema` JSON-Schema, `Container` anida jerárquicamente con `visibility` (`PRIVATE | ORG_INTERNAL | SHARED_B2B | PUBLIC`) e `Item` valida `customFields` contra el schema de su tipo. `Team`/`TeamMember` agrupan memberships para grants de ACL; `Note` se ancla a recursos por soft-ref.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "erDiagram\n    Organization ||--o{ ItemType : \"owns (NULL = global catalog)\"\n    Organization ||--o{ Container : \"owns\"\n    Container ||--o{ Container : \"nests via parentId\"\n    Container ||--o{ Item : \"holds\"\n    ItemType ||--o{ Item : \"types\"\n    Item ||--o{ ItemInteraction : \"receives\"\n    User ||--o{ ItemInteraction : \"creates\"",
                                "foot": "las entidades del workspace engine"
                            },
                            "items": [
                                "Webhooks salientes: `OutboxEvent` durable drenado por `WebhookDrainJob` (HMAC-SHA256, backoff exponencial); `WebhookEventDefinition` es un catálogo plataforma — eventos nuevos son no-exportables por defecto.",
                                "Billing: Stripe es la fuente de verdad; el webhook idempotente (`BillingEvent.stripeEventId` dedup) alimenta read models (`Subscription`, `BillingTransaction`) y resincroniza sesiones sin re-login.",
                                "Sesiones: `Session` en Redis guarda permisos resueltos + snapshot de módulos de la membership activa; todo cambio de permisos llama a `refreshMembershipSessionContexts`."
                            ]
                        },
                        {
                            "title": "Webhooks salientes",
                            "tab": "comms",
                            "body": "Cada evento de dominio exportable se refleja en `OutboxEvent` vía un publisher `subscribeAll` (dual-write) y lo drena `WebhookDrainJob` desde la queue `webhooks`: POSTs firmados con HMAC-SHA256, al menos una vez y backoff exponencial. `WebhookEndpoint` exige una lista no vacía de eventos del catálogo `WebhookEventDefinition` — los eventos nuevos son no exportables por defecto y el publisher los descarta antes de persistir. Los cálculos de prorrateo y ciclos de facturación usan aritmética decimal exacta, sin errores de coma flotante.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "sequenceDiagram\n    participant UC as Use case\n    participant DE as domainEvents (in-process)\n    participant OP as Outbox publisher\n    participant DB as Postgres (OutboxEvent)\n    participant Q as webhooks queue\n    participant W as WebhookDrainJob\n    participant EP as Org webhook endpoint\n\n    UC->>DE: emit('workspace.item.created', payload)\n    DE->>OP: subscribeAll handler\n    OP->>OP: exportable? (WebhookEventDefinition catalog)\n    OP->>DB: insert OutboxEvent (org, eventType, payload)\n    OP->>Q: dispatch WebhookDrainJob\n    Q->>W: drain due rows\n    W->>EP: POST signed payload (HMAC-SHA256)",
                                "foot": "el catálogo decide qué eventos pueden salir de la plataforma"
                            }
                        },
                        {
                            "title": "Jobs, eventos e integraciones",
                            "tab": "comms",
                            "items": [
                                "BullMQ con 3 queues (`emails`, `maintenance`, `webhooks`) derivadas de los manifiestos; los workers resuelven use-case IDs estables por la misma factory que HTTP — validación y permisos idénticos.",
                                "`SagaReconcileJob` en `maintenance` recupera sagas stale: forward recovery, compensación y dead-lettering sobre `SagaInstance`/`SagaStep`.",
                                "`domainEvents` es un bus tipado in-process; los eventos exportables se duplican a `OutboxEvent` vía `subscribeAll` (dual-write) y se entregan firmados con HMAC-SHA256.",
                                "`transactionRunner` expone transacciones interactivas de Prisma; `errorMiddleware` traduce todo a un envelope uniforme `{status, code, jobId}` con field errors para el frontend."
                            ]
                        }
                    ],
                    "factsTitle": "Stack y decisiones",
                    "highlights": [
                        {
                            "lead": "Aislamiento multi-tenant estructural:",
                            "text": "Cada entidad de tenant lleva `organizationId` y los repositorios filtran por él; `assertTenantScope` protege cada recurso. El acceso cross-módulo está declarado por manifiesto — un caso de uso no puede alcanzar datos de otro tenant por una vía no declarada."
                        },
                        {
                            "lead": "Contratos estables desacoplados del código:",
                            "text": "~170 use cases registrados por ID estable en manifiestos; HTTP, OpenAPI, workers y frontend resuelven por ID, así que renombrar una clase nunca rompe el contrato externo. El spec OpenAPI se genera desde las mismas reglas de validación que enforce la API — no puede divergir."
                        },
                        {
                            "lead": "Billing y webhooks production-grade:",
                            "text": "Stripe como fuente de verdad con webhook idempotente (dedup por `stripeEventId`), read models locales y sesiones resincronizadas sin re-login. Webhooks salientes vía outbox durable: firma HMAC-SHA256, catálogo de eventos exportables y backoff exponencial."
                        },
                        {
                            "lead": "Calidad verificable:",
                            "text": "~330 archivos de test y ~2.900 casos al 100% de cobertura sobre el wiring real (container, repos, middlewares) sin servicios externos; arranque fail-fast con validación convict de config, use cases y bindings en startup."
                        }
                    ],
                    "facts": [
                        {
                            "k": "Stack",
                            "v": "Node 22 · Express 5 · TS"
                        },
                        {
                            "k": "Arquitectura",
                            "v": "Clean · 23 manifiestos"
                        },
                        {
                            "k": "Casos de uso",
                            "v": "~170 con IDs estables"
                        },
                        {
                            "k": "Persistencia",
                            "v": "Postgres · Redis · Mongo"
                        },
                        {
                            "k": "Colas",
                            "v": "BullMQ · 3 queues"
                        },
                        {
                            "k": "Billing",
                            "v": "Stripe · idempotente"
                        },
                        {
                            "k": "Tests",
                            "v": "~2.900 · 100% cov."
                        },
                        {
                            "k": "API docs",
                            "v": "OpenAPI + VitePress"
                        }
                    ],
                    "roadmap": [
                        "Escrituras cross-tenant en conexiones B2B",
                        "Metering de cuotas para shares",
                        "Interacciones BOOKING en items compartidos",
                        "Descubrimiento público de conexiones"
                    ],
                    "metrics": [
                        {
                            "value": "~170",
                            "label": "Casos de uso aislados"
                        },
                        {
                            "value": "0",
                            "label": "Dependencias en dominio"
                        },
                        {
                            "value": "7",
                            "label": "Flujos core de negocio"
                        },
                        {
                            "value": "100%",
                            "label": "Contratos tipados"
                        }
                    ],
                    "lifecycleDiagram": true,
                    "adrs": [
                        {
                            "title": "ADR-01 · Multi-tenancy: schema compartido vs. DBs aisladas",
                            "problem": "Escalar cientos de organizaciones B2B sin multiplicar los costos operativos ni la complejidad de migraciones de base de datos.",
                            "decision": "Esquema compartido (shared schema) con aislamiento lógico estricto forzado a nivel de repositorio y contexto de ejecución.",
                            "tradeoff": "Menor costo de infraestructura y migraciones atómicas, a cambio de exigir disciplina estricta en tests de integración para evitar fugas de datos entre tenants."
                        },
                        {
                            "title": "ADR-02 · Clean Architecture con ~170 casos de uso atómicos",
                            "problem": "Los servicios monolíticos (\"fat services\") se vuelven inmantenibles y difíciles de testear a medida que crece la lógica SaaS.",
                            "decision": "Dividir cada operación de negocio en un use case individual con contratos de entrada/salida inmutables e inversión de dependencias.",
                            "tradeoff": "Mayor cantidad de archivos y boilerplate inicial, pero velocidad de desarrollo constante a largo plazo y tests unitarios en milisegundos sin levantar HTTP ni DB."
                        },
                        {
                            "title": "ADR-03 · Idempotencia en billing y webhooks firmados",
                            "problem": "Los reintentos de red de Stripe o eventos duplicados pueden provocar cobros dobles o estados inconsistentes en las suscripciones.",
                            "decision": "Verificación criptográfica de firmas HMAC, registro de event_id procesados en transacción atómica y procesamiento desacoplado.",
                            "tradeoff": "Ligero incremento en la latencia de ingesta del webhook a cambio de consistencia financiera garantizada."
                        }
                    ],
                    "simulator": [
                        {
                            "id": "org-create",
                            "method": "POST",
                            "path": "/v1/organization",
                            "title": "Crear organización (tenant + owner)",
                            "desc": "Bootstrap de un nuevo workspace: crea la organización, siembra los roles template y la membership owner en una sola transacción.",
                            "headers": [
                                {
                                    "name": "Authorization",
                                    "value": "Bearer eyJhbGciOiJIUzI1NiIs…"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"name\": \"Acme Corp\",\n  \"organizationType\": \"company\",\n  \"timezone\": \"America/Argentina/Buenos_Aires\"\n}",
                            "steps": [
                                "Auth middleware: JWT → AuthenticatedUser",
                                "fastest-validator: schema `organization.create`",
                                "assertTenantScope: contexto de org resuelto",
                                "UseCase: OrganizationCreateUseCase → tx atómica"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XK4M2Q\",\n  \"data\": {\n    \"id\": \"org_01J9XK4M2Q\",\n    \"name\": \"Acme Corp\",\n    \"slug\": \"acme-corp\",\n    \"organizationType\": \"company\",\n    \"ownerMembershipId\": \"mem_01J9XK4M7R\"\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"organization created with owner bootstrap\"\n  }\n}",
                            "errorStatus": 403,
                            "errorStatusText": "Forbidden",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 403,\n  \"name\": \"ForbiddenError\",\n  \"message\": \"Missing permission: organization.create\",\n  \"errorId\": \"err_01J9XK4M9T\",\n  \"jobId\": \"job_01J9XK4M2Q\",\n  \"requiredPermission\": \"organization.create\"\n}"
                        },
                        {
                            "id": "membership-invite",
                            "method": "POST",
                            "path": "/v1/membership/invite",
                            "title": "Invitar miembro (RBAC + invitación)",
                            "desc": "Valida que el actor solo pueda delegar permisos dentro de su delegation ceiling y respeta los límites del plan antes de emitir la invitación.",
                            "headers": [
                                {
                                    "name": "Authorization",
                                    "value": "Bearer eyJhbGciOiJIUzI1NiIs…"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"email\": \"ana@acme.dev\",\n  \"roleId\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\",\n  \"permissionOverrides\": [\n    { \"key\": \"billing.view\", \"disabled\": false }\n  ]\n}",
                            "steps": [
                                "permissionMiddleware: `membership.invite`",
                                "Delegation ceiling: permisos dentro del set del actor",
                                "Plan limits: max_members · invitation_ttl_hours",
                                "UseCase: MembershipInviteUseCase → Invitation + email job"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XM8Q1A\",\n  \"data\": {\n    \"id\": \"inv_01J9XM8Q1A\",\n    \"email\": \"ana@acme.dev\",\n    \"roleId\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\",\n    \"status\": \"pending\",\n    \"expiresAt\": \"2026-01-07T12:00:00.000Z\"\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"invitation sent\"\n  }\n}",
                            "errorStatus": 403,
                            "errorStatusText": "Forbidden",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 403,\n  \"name\": \"ForbiddenError\",\n  \"message\": \"Permission 'billing.admin' exceeds the actor delegation ceiling\",\n  \"errorId\": \"err_01J9XM8Q4B\",\n  \"jobId\": \"job_01J9XM8Q1A\",\n  \"requiredPermission\": \"membership.invite\"\n}"
                        },
                        {
                            "id": "billing-webhook",
                            "method": "POST",
                            "path": "/v1/billing/webhook",
                            "title": "Webhook Stripe (invoice.paid)",
                            "desc": "Evento de Stripe: firma HMAC verificada, dedup por stripeEventId en transacción atómica y read models de suscripción actualizados.",
                            "headers": [
                                {
                                    "name": "Stripe-Signature",
                                    "value": "t=1767139200,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"id\": \"evt_1J9XNB2K7Q\",\n  \"type\": \"invoice.paid\",\n  \"data\": {\n    \"object\": {\n      \"id\": \"in_1J9XNB2K7Q\",\n      \"subscription\": \"sub_1J9XNB2K7Q\",\n      \"amount_paid\": 4900,\n      \"currency\": \"usd\",\n      \"status\": \"paid\"\n    }\n  }\n}",
                            "steps": [
                                "billingWebhookMiddleware: verifica firma HMAC-SHA256",
                                "BillingEvent.stripeEventId → dedup atómico",
                                "Read models: Subscription + BillingTransaction",
                                "refreshOrganizationSessionContexts: moduleKeys sin re-login",
                                "Outbox → WebhookDrainJob (eventos salientes firmados)"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XNB2K7Q\",\n  \"data\": {\n    \"received\": true,\n    \"eventType\": \"invoice.paid\",\n    \"billingEventId\": \"bev_01J9XNB2K7Q\",\n    \"duplicate\": false\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"webhook processed\"\n  }\n}",
                            "errorStatus": 400,
                            "errorStatusText": "Bad Request",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 400,\n  \"name\": \"BadRequestError\",\n  \"message\": \"Invalid webhook signature\",\n  \"errorId\": \"err_01J9XNB2M1C\",\n  \"jobId\": \"job_01J9XNB2K7Q\"\n}"
                        }
                    ],
                    "domains": [
                        {
                            "name": "Auth",
                            "desc": "Autenticación, sesiones JWT, refresh tokens httpOnly, rotación segura y cambio de organización activa.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/auth"
                        },
                        {
                            "name": "Workspace",
                            "desc": "Ciclo de vida del tenant: creación, bootstrap con owner, configuración y límites por plan.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/workspace"
                        },
                        {
                            "name": "Memberships",
                            "desc": "Invitaciones por email, roles template del catálogo de plataforma y transferencia de ownership.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/memberships"
                        },
                        {
                            "name": "Teams",
                            "desc": "Sub-agrupaciones dentro de la organización para grants de ACL granulares por equipo.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/teams"
                        },
                        {
                            "name": "Connections",
                            "desc": "Conexiones B2B direccionales entre organizaciones y SharedContainer de solo lectura.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/connections"
                        },
                        {
                            "name": "Billing",
                            "desc": "Planes, checkout, asientos (seats) y sincronización idempotente de suscripciones con Stripe.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/billing"
                        },
                        {
                            "name": "Webhooks",
                            "desc": "Ingesta verificada de eventos externos (Stripe) y despacho saliente firmado HMAC-SHA256.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/webhooks"
                        }
                    ],
                    "deepLinks": [
                        {
                            "label": "Arquitectura general",
                            "url": "https://api--ts-template.ezga.dev/docs/architecture/overview"
                        },
                        {
                            "label": "Modelo de datos",
                            "url": "https://api--ts-template.ezga.dev/docs/architecture/data-model"
                        },
                        {
                            "label": "Decisiones (ADRs)",
                            "url": "https://api--ts-template.ezga.dev/docs/decisions/"
                        },
                        {
                            "label": "Flujos de negocio",
                            "url": "https://api--ts-template.ezga.dev/docs/flows/auth"
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js 22",
                        "Express 5",
                        "Clean Architecture",
                        "PostgreSQL",
                        "Prisma",
                        "Redis",
                        "BullMQ",
                        "MongoDB",
                        "Stripe",
                        "Multi-tenant",
                        "OpenAPI"
                    ]
                },
                {
                    "title": "financial-fns",
                    "kind": "Librería TypeScript · Open Source · Zero dependencies",
                    "desc": "Funciones financieras para TypeScript: aritmética decimal exacta sin dependencias, préstamos, anualidades, flujos de caja, depreciación, calendarios, renta fija y letras del tesoro.",
                    "longDesc": "Librería financiera para TypeScript inspirada en la ergonomía de `date-fns` y la compatibilidad con funciones de Excel. Diseñada con aritmética decimal exacta sin dependencias externas para préstamos, anualidades, flujos de caja (`XIRR`/`XNPV`), depreciación, calendarios, renta fija y letras del tesoro.\n\nEl paquete no tiene dependencias de runtime: la aritmética decimal está implementada por la propia clase Decimal de la librería, por lo que las aplicaciones no necesitan Decimal.js ni ningún otro paquete decimal.\n\nEl paquete tiene un root export 1.x congelado. Preserva el comportamiento legacy number/NaN y ofrece APIs *Strict aditivas para validación explícita y resultados estructurados de los solvers.",
                    "url": "https://github.com/iamezga/financial-fns",
                    "npmUrl": "https://www.npmjs.com/package/financial-fns",
                    "docsUrl": "https://iamezga.github.io/financial-fns/",
                    "featured": true,
                    "snippet": "import { xirr } from 'financial-fns'\n\nconst annualRate = xirr(\n  [-10000, 2750, 4250, 3250, 2750],\n  paymentDates,\n)\n\n// 0.3734… — TIR anualizada",
                    "snippetName": "xirr.ts",
                    "installCmd": "npm install financial-fns",
                    "metrics": [
                        {
                            "value": "0",
                            "label": "Dependencias externas"
                        },
                        {
                            "value": "7",
                            "label": "Dominios financieros"
                        },
                        {
                            "value": "100%",
                            "label": "Aritmética decimal exacta"
                        },
                        {
                            "value": "ESM + CJS",
                            "label": "Soporte dual & tipos strict"
                        }
                    ],
                    "jumps": [
                        {
                            "label": "01 · Motor Decimal",
                            "id": "decimal-engine"
                        },
                        {
                            "label": "02 · Decisiones (ADRs)",
                            "id": "adrs"
                        },
                        {
                            "label": "03 · Playground",
                            "id": "playground"
                        },
                        {
                            "label": "04 · Módulos & Excel",
                            "id": "modules"
                        },
                        {
                            "label": "05 · Deep Dive",
                            "id": "deep-dive"
                        }
                    ],
                    "tabs": {
                        "solver": "Solver XIRR",
                        "daycount": "Day-Count",
                        "excel": "Paridad Excel"
                    },
                    "decimalDiagram": true,
                    "adrs": [
                        {
                            "title": "ADR-01 · Aritmética decimal exacta sin dependencias",
                            "problem": "Los números en coma flotante (IEEE 754) acumulan errores de redondeo en iteraciones largas — préstamos a 360 meses o valoraciones de bonos arrastran desviaciones de céntimos — mientras que importar una librería decimal pesada infla el bundle y añade superficie de dependencias.",
                            "decision": "Implementar un núcleo interno de aritmética decimal exacta propio, sin dependencias de terceros y con soporte nativo de tree-shaking.",
                            "tradeoff": "Mayor complejidad en la implementación interna de las operaciones matemáticas frente a usar `decimal.js`, a cambio de control absoluto sobre rendimiento, cero vulnerabilidades transitivas y bundle mínimo."
                        },
                        {
                            "title": "ADR-02 · API funcional pura e inmutable (estilo date-fns)",
                            "problem": "Las librerías financieras orientadas a clases o con estado mutable dificultan la composición funcional, la serialización y el tree-shaking en aplicaciones modernas.",
                            "decision": "Exponer cada cálculo como una función pura, determinista y sin efectos secundarios (`xirr`, `xnpv`, `pmt`, `ipmt`, `ppmt`, `irr`, `npv`, etc.) con tipado estricto en TypeScript.",
                            "tradeoff": "Firmas de función explícitas que requieren pasar todos los parámetros en cada llamada, a cambio de predictibilidad total, facilidad de testeo y eliminación de código muerto en el build."
                        },
                        {
                            "title": "ADR-03 · Convergencia robusta en métodos iterativos (XIRR / IRR)",
                            "problem": "El cálculo de la TIR con fechas irregulares (`XIRR`) mediante Newton-Raphson puro puede divergir o entrar en bucles infinitos ante flujos de caja no convencionales o múltiples cambios de signo.",
                            "decision": "Combinar una aproximación inicial inteligente con Newton-Raphson y un respaldo de bisección/Brent con tolerancia configurable y límite de iteraciones.",
                            "tradeoff": "Ligeramente más código en los solvers de flujos de caja a cambio de estabilidad numérica garantizada y paridad con los resultados de Microsoft Excel."
                        }
                    ],
                    "playground": true,
                    "closingNote": "Código abierto · Licencia MIT · Disponible en npm como financial-fns",
                    "modules": [
                        {
                            "name": "Flujos de Caja",
                            "desc": "`xirr` · `xnpv` · `irr` · `npv` · `mirr` — evaluación de inversiones con períodos regulares e irregulares."
                        },
                        {
                            "name": "Préstamos",
                            "desc": "`pmt` · `ipmt` · `ppmt` · `cumipmt` · `cumprinc` — cuadros de amortización completos con precisión decimal."
                        },
                        {
                            "name": "Anualidades",
                            "desc": "`fv` · `pv` · `nper` · `rate` · `fvschedule` — valor presente, valor futuro y tasas periódicas."
                        },
                        {
                            "name": "Tasas de Interés",
                            "desc": "`effect` — conversión exacta entre tasa nominal y tasa efectiva anual (TAE)."
                        },
                        {
                            "name": "Depreciación",
                            "desc": "`sln` · `ddb` · `syd` · `db` — amortización contable lineal, acelerada y suma de dígitos."
                        },
                        {
                            "name": "Calendarios",
                            "desc": "`yearfrac` y bases `30/360`, `Actual/360`, `Actual/365`, `Actual/Actual` — fracciones de año estándar en banca."
                        },
                        {
                            "name": "Renta Fija & Letras",
                            "desc": "`treasuryBill*` · `price` · `yield` — valoración de deuda soberana y bonos."
                        }
                    ],
                    "deepLinks": [
                        {
                            "label": "README & API Docs ↗",
                            "url": "https://github.com/iamezga/financial-fns/blob/main/README.md"
                        },
                        {
                            "label": "Paquete en NPM ↗",
                            "url": "https://www.npmjs.com/package/financial-fns"
                        },
                        {
                            "label": "Changelog (v1.1.0) ↗",
                            "url": "https://github.com/iamezga/financial-fns/blob/main/CHANGELOG.md"
                        },
                        {
                            "label": "Suite de Tests ↗",
                            "url": "https://github.com/iamezga/financial-fns/tree/main/tests"
                        }
                    ],
                    "blocks": [
                        {
                            "title": "Solver XIRR — Newton-Raphson con fallback",
                            "tab": "solver",
                            "body": "`xirrStrict` resuelve la tasa que anula el XNPV de una serie de flujos fechados. Parte de una aproximación inicial y itera con Newton-Raphson; si el método diverge o no hay cambio de signo en el intervalo, cae a bisección/Brent. El resultado es un `SolverResult` estructurado con `status`, `root` e iteraciones — nunca un `NaN` silencioso en la variante strict.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart TD\n  A[\"cashFlows + dates\"] --> B[\"initial guess\"]\n  B --> C{\"Newton-Raphson\"}\n  C -->|\"|f(x)| ≤ tolerance\"| D[\"SolverResult\"<br/>converged\"]\n  C -->|\"diverges / no sign change\"| E[\"bisection · Brent fallback\"]\n  E --> D\n  C -->|\"max iterations\"| F[\"status: not-converged\"]",
                                "foot": "la API legacy devuelve number/NaN; *Strict devuelve SolverResult con estado explícito"
                            },
                            "items": [
                                "Newton-Raphson converge en pocas iteraciones para flujos convencionales; el fallback garantiza resultado o `not-converged` explícito en casos patológicos.",
                                "La tolerancia y el límite de iteraciones son configurables vía `FunctionOptions` — el solver es determinista para una misma entrada.",
                                "Paridad verificada contra Excel: los vectores dorados del repo incluyen casos `XIRR`/`IRR` comparados con resultados de hoja de cálculo."
                            ]
                        },
                        {
                            "title": "Convenciones de calendario (day-count)",
                            "tab": "daycount",
                            "body": "`dayCountFractionStrict` calcula la fracción de año transcurrida entre dos fechas UTC según la convención financiera indicada — el mismo período puede valer 0.4959 o 0.5028 según la base, lo que impacta directamente en intereses de mercado monetario vs. bonos.",
                            "table": {
                                "columns": [
                                    "Convención",
                                    "Fracción de año",
                                    "Uso típico"
                                ],
                                "rows": [
                                    [
                                        "actual/360",
                                        "0.502778",
                                        "Mercado monetario · préstamos"
                                    ],
                                    [
                                        "actual/365-fixed",
                                        "0.495890",
                                        "Bonos corporativos UK/US"
                                    ],
                                    [
                                        "actual/actual-isda",
                                        "0.495890",
                                        "Bonos · ISDA real/real"
                                    ],
                                    [
                                        "30/360-us",
                                        "0.500000",
                                        "Bonos US estándar"
                                    ],
                                    [
                                        "30/360-eu",
                                        "0.500000",
                                        "Mercados europeos"
                                    ],
                                    [
                                        "30e/360",
                                        "0.500000",
                                        "Eurobonos · 30E/360"
                                    ]
                                ]
                            },
                            "items": [
                                "Las 6 convenciones son explícitas — no hay default silencioso: el caller declara `convention` en `DayCountOptions`.",
                                "Fechas siempre en UTC: `dayCountByDate`/`dayCountByDateTime` normalizan componentes de calendario sin sorpresas de zona horaria."
                            ]
                        },
                        {
                            "title": "Paridad con Excel (EN / ES)",
                            "tab": "excel",
                            "body": "Cada función está validada contra resultados de referencia de hojas de cálculo financieras — la paridad permite migrar modelos de Excel a TypeScript sin reevaluar supuestos.",
                            "table": {
                                "columns": [
                                    "financial-fns",
                                    "Excel EN",
                                    "Excel ES"
                                ],
                                "rows": [
                                    [
                                        "xirr",
                                        "=XIRR",
                                        "=TIR.NO.PER"
                                    ],
                                    [
                                        "irr",
                                        "=IRR",
                                        "=TIR"
                                    ],
                                    [
                                        "npv",
                                        "=NPV",
                                        "=VNA"
                                    ],
                                    [
                                        "xnpv",
                                        "— (custom)",
                                        "—"
                                    ],
                                    [
                                        "pmt",
                                        "=PMT",
                                        "=PAGO"
                                    ],
                                    [
                                        "ipmt",
                                        "=IPMT",
                                        "=INTERES.PAGO"
                                    ],
                                    [
                                        "ppmt",
                                        "=PPMT",
                                        "=PAGO.INT.DE.P"
                                    ],
                                    [
                                        "fv",
                                        "=FV",
                                        "=VF"
                                    ],
                                    [
                                        "pv",
                                        "=PV",
                                        "=VA"
                                    ],
                                    [
                                        "nper",
                                        "=NPER",
                                        "=NPER"
                                    ],
                                    [
                                        "rate",
                                        "=RATE",
                                        "=TASA"
                                    ],
                                    [
                                        "effect",
                                        "=EFFECT",
                                        "=INT.EFECTIVO"
                                    ]
                                ]
                            },
                            "items": [
                                "Las convenciones de signo y timing (`dueDateType` 0/1) siguen el modelo de Excel — los resultados son directamente comparables.",
                                "Las variantes `*Strict` añaden validación explícita y `SolverResult` estructurado por encima del comportamiento legacy number/NaN."
                            ]
                        }
                    ],
                    "highlights": [
                        {
                            "lead": "Paridad verificada contra Excel:",
                            "text": "Cada función está validada contra resultados de referencia de hojas de cálculo financieras para garantizar consistencia en auditorías y migraciones."
                        },
                        {
                            "lead": "Cero errores de precisión acumulada:",
                            "text": "La normalización decimal evita desviaciones de céntimos en cuadros de amortización largos o cálculos de intereses compuestos."
                        },
                        {
                            "lead": "Tree-shaking nativo:",
                            "text": "Importar `import { xirr } from 'financial-fns'` empaqueta únicamente el código necesario para esa función y su núcleo decimal."
                        }
                    ],
                    "factsTitle": "Stack y decisiones",
                    "facts": [
                        {
                            "k": "Lenguaje",
                            "v": "TypeScript (strict)"
                        },
                        {
                            "k": "Dependencias",
                            "v": "0 (zero-deps)"
                        },
                        {
                            "k": "Distribución",
                            "v": "ESM + CJS + .d.ts"
                        },
                        {
                            "k": "Runtimes",
                            "v": "Node · Bun · Deno · Browser"
                        },
                        {
                            "k": "Testing",
                            "v": "Jest · paridad Excel"
                        },
                        {
                            "k": "Licencia",
                            "v": "Open Source"
                        }
                    ],
                    "roadmap": [
                        "Amortización francesa (EMI) y alemana",
                        "Tasas variables indexadas con resets",
                        "Leasing con valor residual",
                        "Coste efectivo TCEA / TAE / APR",
                        "Ledger de préstamo y prepago",
                        "Crédito revolving y mínimo de pago"
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js ≥ 20",
                        "ESM + CJS",
                        "npm",
                        "Cero dependencias"
                    ]
                },

                {
                    "title": "Proyecto dos",
                    "desc": "Descripción del proyecto próximamente."
                },
                {
                    "title": "Proyecto tres",
                    "desc": "Descripción del proyecto próximamente."
                }
            ] as ProjectCard[]
        },
        "contact": {
            "index": "04",
            "titleA": "¿Tienes un proyecto",
            "titleB": "en mente?",
            "sub": "Estoy abierto a nuevas oportunidades, colaboraciones o simplemente a charlar de tecnología. Escríbeme.",
            "copy": "Copiar email",
            "copied": "¡Copiado!",
            "github": "GitHub",
            "linkedin": "LinkedIn"
        },
        "footer": {
            "rights": "Todos los derechos reservados.",
            "made": "Hecho con React + Vite"
        }
    },
    "en": {
        "nav": {
            "skip": "Skip to content",
            "about": "About",
            "stack": "Stack",
            "projects": "Projects",
            "contact": "Contact"
        },
        "hero": {
            "eyebrow": "Available for new projects",
            "greeting": "Hi, I'm",
            "nameFirst": "Ezequiel",
            "nameLast": "Garay",
            "roles": [
                "Fullstack Developer",
                "Backend-Leaning Fullstack"
            ],
            "desc": "I design and build robust backend systems and end-to-end products. 6 years turning ideas into software that runs in production.",
            "ctaProjects": "View projects",
            "ctaContact": "Get in touch",
            "stats": [
                {
                    "num": "6+",
                    "lbl": "years of experience"
                }
            ]
        },
        "about": {
            "index": "01",
            "title": "About me",
            "cardRole": "Fullstack Developer",
            "facts": [
                {
                    "k": "Location",
                    "v": "Barcelona, Spain"
                },
                {
                    "k": "Role",
                    "v": "Fullstack Developer"
                },
                {
                    "k": "Focus",
                    "v": "Backend & Architecture"
                },
                {
                    "k": "Side passion",
                    "v": "Trumpet"
                }
            ],
            "p1": "I'm originally from Santiago del Estero, Argentina, and have been living in Barcelona since 2017. Outside of tech, I'm a musician — I've played the trumpet since childhood, a discipline that taught me the value of consistency, active listening, and teamwork.",
            "p2": "I started coding out of pure curiosity as a hobby, until the hours spent building things made it clear I had found my career path.",
            "p3": "Today, I bring over 6 years of experience designing software architecture, business logic, and scalable backend systems. While backend is my main passion, I've worked end-to-end as a fullstack developer across every role — owning products from database design to the final user interface.",
            "p4": "I thrive on turning complex operational challenges into clean, fast solutions and continuously evolving as an engineer.",
            "expTitle": "Experience",
            "visitSite": "Visit website",
            "exp": [
                {
                    "period": "2024 — Present",
                    "role": "Lead Backend & Systems Developer",
                    "org": "Grupo Konector",
                    "url": "https://konector.com/",
                    "dateRange": "Mar 2024 – Present",
                    "desc": "Sole developer owning the architecture, databases, core backend services, and management interfaces for the group's energy division. I build and maintain the central REST APIs, pricing engines, web portals, and automation pipelines consumed across multiple platforms developed by partner teams (Solve The X and SucaSuc).",
                    "hits": [
                        {
                            "lead": "Energy Comparator & Pricing Engine:",
                            "text": "Re-architected the centralized rate comparison engine and database queries — reducing comparison response times by **96%** (20x faster) and cutting bulk tariff upload processing times by **90%** across all group brands."
                        },
                        {
                            "lead": "API Modernization, Security & Observability:",
                            "text": "Refactored the core legacy REST API into a strict JSON standard, implementing granular role-based access control (RBAC), per-consumer request auditing, and resilient asynchronous CRM lead sync queues with automated retries."
                        },
                        {
                            "lead": "Automated Scraping & ERP Sync:",
                            "text": "Built a TypeScript/Puppeteer scraping service deployed via CI/CD on AWS EC2 (Dokku) and S3 to extract legal clauses and sync contract statuses with Microsoft Business Central during a live zero-downtime ERP migration."
                        },
                        {
                            "lead": "Web Portals & Compliance:",
                            "text": "Built and maintained frontend interfaces for commercial agents, backoffice dashboards, digital contract signing workflows (SMS/email), and automated GDPR data anonymization modules for legal and HR compliance."
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "PHP",
                        "Node.js",
                        "React",
                        "Svelte",
                        "SQL",
                        "MongoDB",
                        "Redis",
                        "Puppeteer",
                        "AWS (EC2 / S3)",
                        "Dokku",
                        "GitHub Actions",
                        "Sentry",
                        "Grafana"
                    ],
                    "milestone": false
                },
                {
                    "period": "2021 — 2024",
                    "role": "Fullstack Developer",
                    "org": "Solve The X",
                    "url": "https://solvethex.com/",
                    "dateRange": "Sep 2021 – Mar 2024",
                    "desc": "Software development agency within Grupo Konector, building custom web platforms and REST APIs for multiple companies across the group's ecosystem.",
                    "hits": [
                        {
                            "lead": "Core Financial Platform:",
                            "text": "Led the end-to-end development (REST API and backoffice frontend) of a credit management system handling customer onboarding, loan origination, collections, settlements, and collateral inventory tracking."
                        },
                        {
                            "lead": "Compliance & Reporting:",
                            "text": "Built automated reporting and documentation pipelines tailored for financial audits and regulatory compliance, alongside an internal wiki documenting business workflows and operational standards."
                        },
                        {
                            "lead": "Incident & Lifecycle Management:",
                            "text": "Designed and maintained incident tracking modules and internal tools to streamline daily operations across different business units."
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js",
                        "Vue",
                        "Svelte",
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Sentry"
                    ],
                    "milestone": false
                },
                {
                    "period": "2021",
                    "role": "Fullstack Developer",
                    "org": "Coometas",
                    "url": "https://coometas.com/",
                    "dateRange": "Feb 2021 – Sep 2021",
                    "desc": "Social-impact platform connecting NGOs, local businesses, and vulnerable families to digitize food aid through mobile vouchers. As the sole developer on the team, I owned the technical execution across the mobile app and management backoffice.",
                    "hits": [
                        {
                            "lead": "Digital Voucher Engine:",
                            "text": "Engineered a cashless voucher system enabling beneficiaries to redeem food packages directly at local shops — a core technical capability that aligned the platform with NGO requirements and became its primary business model."
                        },
                        {
                            "lead": "Cross-Platform Mobile App:",
                            "text": "Built and maintained the iOS and Android application using React Native, integrating Stripe for payment processing."
                        },
                        {
                            "lead": "Management Backoffice:",
                            "text": "Developed the web administration panel in PHP, Vue, and SQL to manage partner merchants, aid distribution, and user operations."
                        }
                    ],
                    "tags": [
                        "React Native",
                        "PHP",
                        "Vue",
                        "SQL",
                        "Stripe"
                    ],
                    "milestone": false
                },
                {
                    "period": "2017 — 2020",
                    "role": "From Hobby to Profession",
                    "org": "Self-Taught & Intensive Engineering Bootcamp",
                    "url": "",
                    "dateRange": "2017 – 2020",
                    "desc": "After years of self-taught coding in my spare time, I made the leap into professional software development in Barcelona through a 7-month, full-time intensive engineering program (40+ hours/week).",
                    "hits": [
                        {
                            "lead": "Hands-On Project Immersion:",
                            "text": "Built over 60 projects modeled after real-world business scenarios, spanning fullstack web architecture, relational and NoSQL database design, and multiple programming paradigms."
                        },
                        {
                            "lead": "Engineering Foundations:",
                            "text": "Solidified core principles in data modeling, clean code practices, version control, and autonomous problem-solving ahead of my first production role."
                        }
                    ],
                    "tags": [
                        "JavaScript",
                        "TypeScript",
                        "Node.js",
                        "PHP",
                        "SQL",
                        "MongoDB",
                        "Git"
                    ],
                    "milestone": false
                }
            ]
        },
        "stack": {
            "index": "02",
            "title": "Stack & Skills",
            "groups": [
                {
                    "name": "Core",
                    "items": [
                        "Node.js",
                        "TypeScript",
                        "JavaScript",
                        "PHP"
                    ]
                },
                {
                    "name": "Frontend",
                    "items": [
                        "React",
                        "Vue",
                        "React Native"
                    ]
                },
                {
                    "name": "Data",
                    "items": [
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Cassandra"
                    ]
                },
                {
                    "name": "Infra & Tools",
                    "items": [
                        "AWS",
                        "Docker",
                        "Dokku",
                        "Git"
                    ]
                },
                {
                    "name": "AI-Native",
                    "items": [
                        "Devin",
                        "Claude",
                        "GitHub Copilot",
                        "Cursor"
                    ]
                },
                {
                    "name": "Observability",
                    "items": [
                        "Sentry",
                        "Grafana",
                        "Axiom"
                    ]
                }
            ]
        },
        "projects": {
            "index": "03",
            "title": "Projects",
            "soon": "Coming soon",
            "view": "View project",
            "back": "Back to projects",
            "overview": "About the project",
            "api": "Public API",
            "compat": "Compatibility",
            "examples": "Usage examples",
            "highlights": "Key points",
            "conventions": "Conventions & standards",
            "roadmap": "Roadmap",
            "copy": "Copy",
            "copied": "Copied!",
            "docsCta": "Explore full documentation",
            "githubCta": "View on GitHub",
            "nextProject": "Next project",
            "prevProject": "Previous",
            "privateRepoNote": "Private repo · Architecture & contracts documented publicly",
            "links": {
                "github": "GitHub",
                "npm": "npm",
                "docs": "Documentation",
                "front": "Front-end"
            },
            "caseStudy": {
                "requestFlow": "Request lifecycle",
                "adrs": "Engineering decisions & trade-offs",
                "simulator": "API contract inspector",
                "request": "Request",
                "pipeline": "Execution pipeline",
                "response": "Response",
                "simulateError": "Simulate error",
                "success": "Success",
                "domains": "Core domains & flows",
                "deepLinks": "Documentation",
                "copyJson": "Copy JSON",
                "problem": "Problem",
                "decision": "Decision",
                "tradeoff": "Trade-off",
                "deepDive": "Deep Dive: architecture & flow diagrams",
                "decimalEngine": "Decimal engine & calculation pipeline",
                "liveCalculator": "Live financial calculator",
                "modules": "Modules & Excel parity",
                "tabs": {
                    "architecture": "Layers & Clean Architecture",
                    "tenancy": "Auth, RBAC & Tenancy",
                    "comms": "Billing, Webhooks & Jobs",
                    "data": "Data Model"
                },
                "playground": {
                    "params": "Parameters",
                    "results": "Results",
                    "code": "TypeScript code",
                    "copyCode": "Copy code",
                    "calculate": "Calculate",
                    "calculating": "Calculating…",
                    "tabs": {
                        "xirr": "XIRR · Dated IRR",
                        "loan": "Loan & amortization",
                        "tbill": "Treasury Bills"
                    },
                    "xirr": {
                        "initial": "Initial investment",
                        "flowsTitle": "Cash flows",
                        "flowPrefix": "Flow",
                        "discount": "XNPV discount rate (%)",
                        "irrLabel": "Annualized IRR · XIRR",
                        "npvLabel": "Net present value · XNPV"
                    },
                    "loan": {
                        "principal": "Principal",
                        "rate": "Annual rate (%)",
                        "term": "Term (months)",
                        "payment": "Monthly payment",
                        "firstInterest": "Interest · month 1",
                        "firstPrincipal": "Principal · month 1",
                        "lastInterest": "Interest · last month",
                        "lastPrincipal": "Principal · last month",
                        "schedule": "Amortization schedule — first 5 periods",
                        "colPeriod": "Period",
                        "colPayment": "Payment",
                        "colPrincipal": "Principal",
                        "colInterest": "Interest",
                        "colBalance": "Balance"
                    },
                    "tbill": {
                        "tenor": "Maturity",
                        "months": "months",
                        "settlement": "Settlement",
                        "price": "Price (per 100)",
                        "basis": "360 basis",
                        "disc": "Discount rate",
                        "inv": "Investment yield",
                        "mm": "Money market yield",
                        "priceWarning": "Invalid price per 100 for discount T-Bills — must be greater than 0 and less than 100."
                    }
                },
                "jumps": [
                    {
                        "label": "01 · Request flow",
                        "id": "request-flow"
                    },
                    {
                        "label": "02 · Decisions (ADRs)",
                        "id": "adrs"
                    },
                    {
                        "label": "03 · API simulator",
                        "id": "inspector"
                    },
                    {
                        "label": "04 · Domains",
                        "id": "domains"
                    },
                    {
                        "label": "05 · Deep dive",
                        "id": "deep-dive"
                    }
                ]
            },
            "cards": [
                {
                    "title": "Multi-tenant SaaS (API)",
                    "kind": "Multi-tenant backend template · Clean Architecture",
                    "desc": "Production-grade core backend for B2B SaaS products. Built on Clean Architecture with strict per-tenant data isolation, a granular permission engine, payment idempotency and 170+ decoupled use cases.",
                    "longDesc": "Multi-tenant SaaS (API) is a production-grade TypeScript backend API architecture built on Clean Architecture, designed as the foundation for production multi-tenant SaaS applications. Each domain is a module with its own manifest, use cases with stable contracts and repositories with explicit per-provider bindings — wiring is validated at boot and fails fast on ambiguous configuration.\n\nThe system implements structural multi-tenant isolation (organizationId + assertTenantScope), scope-based RBAC with a delegation ceiling, JWT sessions with Redis-cached context, Stripe billing (idempotent webhook, local read models and session resync without re-login) and outbound webhooks via a durable outbox with HMAC-SHA256 signatures and an exportable-event catalog.\n\nQuality is verifiable: **~330 test files and ~2,900 cases at 100% coverage** running against the real wiring with no external services, OpenAPI generated from the same validation rules the API enforces, a Bruno collection and a VitePress documentation site served at /docs.",
                    "docsUrl": "https://api--ts-template.ezga.dev/docs/",
                    "frontUrl": "https://multitenant-react-template.ezga.dev/",
                    "featured": true,
                    "snippet": "export class TaskCreateUseCase extends UseCase<TaskCreateJobInterface> {\n  static readonly permission = 'task.create'\n\n  public async run(job) {\n    // pure business logic — Job in, result out\n  }\n}",
                    "snippetName": "TaskCreateUseCase.ts",
                    "cardDiagram": {
                        "flow": {
                            "request": "Request",
                            "auth": "Auth / Tenant",
                            "authSub": "resolver · org scope",
                            "guard": "RBAC Guard",
                            "guardSub": "plan · permissions",
                            "useCase": "Use Case",
                            "useCaseSub": "+170 stable IDs",
                            "schema": "Shared Schema",
                            "schemaSub": "Postgres · Prisma",
                            "isolation": "row isolation — every query scoped by organizationId",
                            "isolationSub": "assertTenantScope guards each resource"
                        }
                    },
                    "blocks": [
                        {
                            "title": "Layered architecture",
                            "tab": "architecture",
                            "body": "Strict Clean Architecture: `modules/` (domains) depends on `lib/` and `core`, never on `http/`. Each domain is a module with its own manifest declaring `kind`, `audience` (tenant | platform | internal) and `consumes` — cross-module dependencies are declared and validated at boot. The ~170 use cases register under stable IDs in `applicationManifest`, so HTTP, OpenAPI, workers and the frontend all resolve by ID: renaming a class never breaks the contract.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart LR\n    subgraph tenant[\"Tenant domain modules\"]\n        auth[auth] --> user[user]\n        auth --> organization\n        auth --> membership\n        auth --> billing\n        auth --> module\n        membership[membership] --> role[role]\n        membership --> organization\n        membership --> billing\n        membership --> permission[permission]\n        membership --> user\n        membership --> module\n        organization[organization] --> membership\n        organization --> billing\n        organization --> module\n        role --> permission\n        role --> organization\n        role --> module\n        billing[billing] --> membership\n        billing --> organization\n        team[team] --> membership\n        workspace[workspace] --> module\n        access[access] --> membership\n        access --> team\n        access --> workspace\n        access --> notes[notes]\n        notes --> workspace\n        connections[connections] --> organization\n        connections --> workspace\n    end\n    subgraph platform[\"Platform modules (system.*)\"]\n        sysaccess[system.access] --> membership\n        sysaccess --> organization\n        sysaccess --> role\n        sysaccess --> permission\n        sysaccess --> module\n        systenants[system.tenants] --> organization\n        syscatalog[system.catalog] --> permission\n        syscatalog --> organization\n        sysaudit[system.audit] -.-> audit[audit]\n        sysbilling[system.billing] -.-> billing\n    end\n    infra[saga · session] -.-> tenant",
                                "foot": "tenant modules only consume repositories declared in `consumes`"
                            },
                            "items": [
                                "Repositories register with explicit per-provider bindings (`{ key, provider, create }`); `repositoryManager` instantiates exactly one — zero or ambiguous bindings fail at startup.",
                                "Cross-module access outside `consumes` throws at runtime: a use case receives a repository manager scoped to its own keys.",
                                "The OpenAPI spec is generated from the same fastest-validator rules the API enforces — the docs cannot drift from real validation."
                            ]
                        },
                        {
                            "title": "Access model: RBAC + ACL",
                            "tab": "tenancy",
                            "body": "The system combines three authorization mechanisms evaluated in layers, each documented as an ADR.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart TD\n    P[\"Permission<br/>scope: GLOBAL | OWNER | TENANT | SYSTEM | USER\"]\n    RP[\"RolePermission<br/>(role baseline)\"]\n    MP[\"MembershipPermission<br/>(per-membership override)\"]\n    R[\"Role<br/>type: custom | template | system<br/>organizationId NULL = catalog\"]\n    M[\"Membership\"]\n\n    P --> RP --> R --> M\n    P --> MP --> M\n\n    M -.->|\"+ all active GLOBAL perms<br/>(implicit, never stored)\"| P\n    M -.->|\"owner-ness derived:<br/>role.key='owner' + type template/system\"| R",
                                "foot": "GLOBAL permissions are implicit; ownership is derived from the role"
                            },
                            "items": [
                                "**Scope-based RBAC** — `Permission.scope` is `GLOBAL | OWNER | TENANT | SYSTEM | USER`: GLOBAL is implicit for every membership (never stored), OWNER is never delegable, and ownership is derived from the role (`key='owner'`), not a Membership flag.",
                                "**Delegation ceiling** — an actor can only grant permissions within their own resolved set; `delegationCeiling` blocks OWNER/USER in baselines and overrides.",
                                "**Hierarchical ACLs** — `ResourceAccess` with `allow` (closed allow-list) and `restrict` (narrowing-only ceiling) modes, evaluated over the resource's ancestor chain: effective access can only narrow downward. Default-open posture, owners bypass, and denials return 404 so restricted resources don't leak existence.",
                                "**Plan & module gating** — `moduleKeys`/`moduleDenials` are snapshotted into the Redis session at login; `moduleGuard` answers 403 with `denialReason` (`plan | permission | module_inactive`)."
                            ]
                        },
                        {
                            "title": "Identity & tenants",
                            "tab": "tenancy",
                            "body": "The identity core models tenancy as aggregates: a `User` holds `Membership`s inside `Organization`s; each membership is classified by `MembershipType`, assigned a platform-catalog `Role` and can carry `MembershipPermission` overrides. `Session`s bind user+membership and cache the context in Redis; `Invitation`s are created by email and only activate the account on accept.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "erDiagram\n    User ||--o{ Membership : \"has\"\n    Organization ||--o{ Membership : \"employs\"\n    Organization ||--o{ OrganizationType : \"typed as\"\n    MembershipType ||--o{ Membership : \"classifies\"\n    Membership }o--|| Role : \"assigned\"\n    Role ||--o{ RolePermission : \"baseline\"\n    Permission ||--o{ RolePermission : \"granted by\"\n    Membership ||--o{ MembershipPermission : \"overrides\"\n    Permission ||--o{ MembershipPermission : \"overridden by\"\n    Membership ||--o{ Session : \"authenticates\"\n    User ||--o{ Session : \"owns\"\n    Organization ||--o{ Invitation : \"receives\"\n    User ||--o{ Invitation : \"sent by\"",
                                "foot": "identity & tenancy schema"
                            },
                            "items": [
                                "Tenancy is structural: `organizationId` + `assertTenantScope` as the first statement of every org-scoped use case.",
                                "GLOBAL permissions are implicit (never stored) and OWNER is non-delegable — ownership derives from the role.",
                                "Every role/permission change calls `refreshMembershipSessionContexts`: live sessions update without re-login."
                            ]
                        },
                        {
                            "title": "B2B connections",
                            "tab": "tenancy",
                            "body": "Cross-tenant collaboration ships as a satellite `connections` module without weakening isolation: directional `OrganizationConnection` (requester→provider, found by org `slug`) with lifecycle `PENDING → ACTIVE → {SUSPENDED, REVOKED, DECLINED}`, and `SharedContainer` as a read-only grant of a `Container` plus its full subtree — the share IS the grant, provider ACLs don't apply to consumers.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart LR\n    subgraph OrgA[\"Requester org (consumer)\"]\n        UA[\"member with<br/>connections.* permission\"]\n    end\n    subgraph OrgB[\"Provider org (owner of the data)\"]\n        UB[\"member with<br/>connections.* permission\"]\n        C[\"Container + subtree<br/>(containers, items)\"]\n    end\n    CONN[\"OrganizationConnection<br/>PENDING → ACTIVE\"]\n    SHARE[\"SharedContainer<br/>(the grant)\"]\n\n    UA -->|\"request by org slug\"| CONN\n    UB -->|\"accept / decline\"| CONN\n    UB -->|\"share container\"| SHARE\n    SHARE -.->|\"read-only\"| UA\n    SHARE --- C",
                                "foot": "per-request authorization, no cache — revoke cuts access on the next call"
                            },
                            "items": [
                                "Lifecycle/share events emit once per party with `audienceOrganizationId`, so both organizations receive them on their own webhook stream.",
                                "`SHARED_B2B` stays a reserved, unwritable visibility enum value — `SharedContainer` is the single B2B mechanism."
                            ]
                        },
                        {
                            "title": "Data model",
                            "tab": "data",
                            "body": "Postgres via Prisma as the transactional source of truth, Redis for sessions and grant caching, MongoDB as an optional audit provider (selected via `AUDIT_PROVIDER`). The workspace is a polymorphic `ItemType → Container → Item` engine: `ItemType` defines a JSON-Schema `fieldSchema`, `Container` nests hierarchically with `visibility` (`PRIVATE | ORG_INTERNAL | SHARED_B2B | PUBLIC`) and `Item` validates `customFields` against its type's schema. `Team`/`TeamMember` group memberships for ACL grants; `Note` anchors to resources via soft-refs.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "erDiagram\n    Organization ||--o{ ItemType : \"owns (NULL = global catalog)\"\n    Organization ||--o{ Container : \"owns\"\n    Container ||--o{ Container : \"nests via parentId\"\n    Container ||--o{ Item : \"holds\"\n    ItemType ||--o{ Item : \"types\"\n    Item ||--o{ ItemInteraction : \"receives\"\n    User ||--o{ ItemInteraction : \"creates\"",
                                "foot": "the workspace engine entities"
                            },
                            "items": [
                                "Outbound webhooks: durable `OutboxEvent` drained by `WebhookDrainJob` (HMAC-SHA256, exponential backoff); `WebhookEventDefinition` is a platform catalog — new events are non-exportable by default.",
                                "Billing: Stripe is the source of truth; the idempotent webhook (`BillingEvent.stripeEventId` dedup) feeds read models (`Subscription`, `BillingTransaction`) and resyncs sessions without re-login.",
                                "Sessions: Redis `Session` stores resolved permissions + module snapshot for the active membership; every permission change calls `refreshMembershipSessionContexts`."
                            ]
                        },
                        {
                            "title": "Outbound webhooks",
                            "tab": "comms",
                            "body": "Every exportable domain event is mirrored into `OutboxEvent` via a `subscribeAll` publisher (dual-write) and drained by `WebhookDrainJob` from the `webhooks` queue: HMAC-SHA256 signed POSTs, at-least-once delivery and exponential backoff. `WebhookEndpoint` requires a non-empty list of events from the `WebhookEventDefinition` catalog — new events are non-exportable by default and the publisher skips them before persisting. Proration and billing-cycle math uses exact-decimal arithmetic — no floating-point errors.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "sequenceDiagram\n    participant UC as Use case\n    participant DE as domainEvents (in-process)\n    participant OP as Outbox publisher\n    participant DB as Postgres (OutboxEvent)\n    participant Q as webhooks queue\n    participant W as WebhookDrainJob\n    participant EP as Org webhook endpoint\n\n    UC->>DE: emit('workspace.item.created', payload)\n    DE->>OP: subscribeAll handler\n    OP->>OP: exportable? (WebhookEventDefinition catalog)\n    OP->>DB: insert OutboxEvent (org, eventType, payload)\n    OP->>Q: dispatch WebhookDrainJob\n    Q->>W: drain due rows\n    W->>EP: POST signed payload (HMAC-SHA256)",
                                "foot": "the catalog decides which events may leave the platform"
                            }
                        },
                        {
                            "title": "Jobs, events & integrations",
                            "tab": "comms",
                            "items": [
                                "BullMQ with 3 queues (`emails`, `maintenance`, `webhooks`) derived from manifests; workers resolve stable use-case IDs through the same factory as HTTP — identical validation and permissions.",
                                "`SagaReconcileJob` on `maintenance` recovers stale sagas: forward recovery, compensation and dead-lettering over `SagaInstance`/`SagaStep`.",
                                "`domainEvents` is a typed in-process bus; exportable events are dual-written to `OutboxEvent` via `subscribeAll` and delivered HMAC-SHA256 signed.",
                                "`transactionRunner` exposes Prisma interactive transactions; `errorMiddleware` maps everything to a uniform `{status, code, jobId}` envelope with field errors for the frontend."
                            ]
                        }
                    ],
                    "factsTitle": "Stack & decisions",
                    "highlights": [
                        {
                            "lead": "Structural multi-tenant isolation:",
                            "text": "Every tenant entity carries `organizationId` and repositories filter by it; `assertTenantScope` guards every resource. Cross-module access is declared per manifest — a use case cannot reach another tenant's data through an undeclared path."
                        },
                        {
                            "lead": "Stable contracts decoupled from code:",
                            "text": "~170 use cases registered under stable IDs in module manifests; HTTP, OpenAPI, workers and the frontend all resolve by ID, so renaming a class never breaks the external contract. The OpenAPI spec is generated from the same validation rules the API enforces — it cannot drift."
                        },
                        {
                            "lead": "Production-grade billing & webhooks:",
                            "text": "Stripe as the source of truth with an idempotent webhook (dedup by `stripeEventId`), local read models and session resync without re-login. Outbound webhooks via a durable outbox: HMAC-SHA256 signatures, exportable-event catalog and exponential backoff."
                        },
                        {
                            "lead": "Verifiable quality:",
                            "text": "~330 test files and ~2,900 cases at 100% coverage against the real wiring (container, repos, middlewares) with no external services; fail-fast boot with convict config validation, use-case and binding checks at startup."
                        }
                    ],
                    "facts": [
                        {
                            "k": "Stack",
                            "v": "Node 22 · Express 5 · TS"
                        },
                        {
                            "k": "Architecture",
                            "v": "Clean · 23 manifests"
                        },
                        {
                            "k": "Use cases",
                            "v": "~170 stable IDs"
                        },
                        {
                            "k": "Persistence",
                            "v": "Postgres · Redis · Mongo"
                        },
                        {
                            "k": "Queues",
                            "v": "BullMQ · 3 queues"
                        },
                        {
                            "k": "Billing",
                            "v": "Stripe · idempotent"
                        },
                        {
                            "k": "Tests",
                            "v": "~2,900 · 100% cov."
                        },
                        {
                            "k": "API docs",
                            "v": "OpenAPI + VitePress"
                        }
                    ],
                    "roadmap": [
                        "Cross-tenant writes in B2B connections",
                        "Quota metering for shared containers",
                        "BOOKING interactions on shared items",
                        "Public connection discovery"
                    ],
                    "metrics": [
                        {
                            "value": "~170",
                            "label": "Isolated use cases"
                        },
                        {
                            "value": "0",
                            "label": "Domain dependencies"
                        },
                        {
                            "value": "7",
                            "label": "Core business flows"
                        },
                        {
                            "value": "100%",
                            "label": "Typed contracts"
                        }
                    ],
                    "lifecycleDiagram": true,
                    "adrs": [
                        {
                            "title": "ADR-01 · Multi-tenancy: shared schema vs. isolated DBs",
                            "problem": "Scaling hundreds of B2B organizations without multiplying operational costs or database migration complexity.",
                            "decision": "Shared schema with strict logical isolation enforced at the repository and execution-context level.",
                            "tradeoff": "Lower infrastructure cost and atomic migrations, in exchange for strict discipline in integration tests to prevent cross-tenant data leaks."
                        },
                        {
                            "title": "ADR-02 · Clean Architecture with ~170 atomic use cases",
                            "problem": "Monolithic \"fat services\" become unmaintainable and hard to test as SaaS business logic grows.",
                            "decision": "Split every business operation into an individual use case with immutable input/output contracts and dependency inversion.",
                            "tradeoff": "More files and initial boilerplate, but constant long-term development speed and millisecond unit tests with no HTTP or DB."
                        },
                        {
                            "title": "ADR-03 · Billing idempotency and signed webhooks",
                            "problem": "Stripe network retries or duplicate events can cause double charges or inconsistent subscription state.",
                            "decision": "Cryptographic HMAC signature verification, atomic recording of processed event_ids and decoupled processing.",
                            "tradeoff": "A slight increase in webhook ingestion latency in exchange for guaranteed financial consistency."
                        }
                    ],
                    "simulator": [
                        {
                            "id": "org-create",
                            "method": "POST",
                            "path": "/v1/organization",
                            "title": "Create organization (tenant + owner)",
                            "desc": "Bootstraps a new workspace: creates the organization, seeds template roles and the owner membership in a single transaction.",
                            "headers": [
                                {
                                    "name": "Authorization",
                                    "value": "Bearer eyJhbGciOiJIUzI1NiIs…"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"name\": \"Acme Corp\",\n  \"organizationType\": \"company\",\n  \"timezone\": \"America/Argentina/Buenos_Aires\"\n}",
                            "steps": [
                                "Auth middleware: JWT → AuthenticatedUser",
                                "fastest-validator: `organization.create` schema",
                                "assertTenantScope: org context resolved",
                                "UseCase: OrganizationCreateUseCase → atomic tx"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XK4M2Q\",\n  \"data\": {\n    \"id\": \"org_01J9XK4M2Q\",\n    \"name\": \"Acme Corp\",\n    \"slug\": \"acme-corp\",\n    \"organizationType\": \"company\",\n    \"ownerMembershipId\": \"mem_01J9XK4M7R\"\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"organization created with owner bootstrap\"\n  }\n}",
                            "errorStatus": 403,
                            "errorStatusText": "Forbidden",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 403,\n  \"name\": \"ForbiddenError\",\n  \"message\": \"Missing permission: organization.create\",\n  \"errorId\": \"err_01J9XK4M9T\",\n  \"jobId\": \"job_01J9XK4M2Q\",\n  \"requiredPermission\": \"organization.create\"\n}"
                        },
                        {
                            "id": "membership-invite",
                            "method": "POST",
                            "path": "/v1/membership/invite",
                            "title": "Invite member (RBAC + invitation)",
                            "desc": "Validates that the actor can only delegate permissions within their delegation ceiling and respects plan limits before issuing the invitation.",
                            "headers": [
                                {
                                    "name": "Authorization",
                                    "value": "Bearer eyJhbGciOiJIUzI1NiIs…"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"email\": \"ana@acme.dev\",\n  \"roleId\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\",\n  \"permissionOverrides\": [\n    { \"key\": \"billing.view\", \"disabled\": false }\n  ]\n}",
                            "steps": [
                                "permissionMiddleware: `membership.invite`",
                                "Delegation ceiling: permissions within the actor's set",
                                "Plan limits: max_members · invitation_ttl_hours",
                                "UseCase: MembershipInviteUseCase → Invitation + email job"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XM8Q1A\",\n  \"data\": {\n    \"id\": \"inv_01J9XM8Q1A\",\n    \"email\": \"ana@acme.dev\",\n    \"roleId\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\",\n    \"status\": \"pending\",\n    \"expiresAt\": \"2026-01-07T12:00:00.000Z\"\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"invitation sent\"\n  }\n}",
                            "errorStatus": 403,
                            "errorStatusText": "Forbidden",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 403,\n  \"name\": \"ForbiddenError\",\n  \"message\": \"Permission 'billing.admin' exceeds the actor delegation ceiling\",\n  \"errorId\": \"err_01J9XM8Q4B\",\n  \"jobId\": \"job_01J9XM8Q1A\",\n  \"requiredPermission\": \"membership.invite\"\n}"
                        },
                        {
                            "id": "billing-webhook",
                            "method": "POST",
                            "path": "/v1/billing/webhook",
                            "title": "Stripe webhook (invoice.paid)",
                            "desc": "Stripe event: HMAC signature verified, dedup by stripeEventId in an atomic transaction and subscription read models updated.",
                            "headers": [
                                {
                                    "name": "Stripe-Signature",
                                    "value": "t=1767139200,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd"
                                },
                                {
                                    "name": "Content-Type",
                                    "value": "application/json"
                                }
                            ],
                            "body": "{\n  \"id\": \"evt_1J9XNB2K7Q\",\n  \"type\": \"invoice.paid\",\n  \"data\": {\n    \"object\": {\n      \"id\": \"in_1J9XNB2K7Q\",\n      \"subscription\": \"sub_1J9XNB2K7Q\",\n      \"amount_paid\": 4900,\n      \"currency\": \"usd\",\n      \"status\": \"paid\"\n    }\n  }\n}",
                            "steps": [
                                "billingWebhookMiddleware: verifies HMAC-SHA256 signature",
                                "BillingEvent.stripeEventId → atomic dedup",
                                "Read models: Subscription + BillingTransaction",
                                "refreshOrganizationSessionContexts: moduleKeys without re-login",
                                "Outbox → WebhookDrainJob (signed outbound events)"
                            ],
                            "responseStatus": 200,
                            "responseStatusText": "OK",
                            "responseBody": "{\n  \"status\": \"success\",\n  \"jobId\": \"job_01J9XNB2K7Q\",\n  \"data\": {\n    \"received\": true,\n    \"eventType\": \"invoice.paid\",\n    \"billingEventId\": \"bev_01J9XNB2K7Q\",\n    \"duplicate\": false\n  },\n  \"metadata\": {\n    \"attempts\": 1,\n    \"message\": \"webhook processed\"\n  }\n}",
                            "errorStatus": 400,
                            "errorStatusText": "Bad Request",
                            "errorBody": "{\n  \"status\": \"error\",\n  \"code\": 400,\n  \"name\": \"BadRequestError\",\n  \"message\": \"Invalid webhook signature\",\n  \"errorId\": \"err_01J9XNB2M1C\",\n  \"jobId\": \"job_01J9XNB2K7Q\"\n}"
                        }
                    ],
                    "domains": [
                        {
                            "name": "Auth",
                            "desc": "Authentication, JWT sessions, httpOnly refresh tokens, secure rotation and active-organization switching.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/auth"
                        },
                        {
                            "name": "Workspace",
                            "desc": "Tenant lifecycle: creation, owner bootstrap, configuration and plan-based limits.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/workspace"
                        },
                        {
                            "name": "Memberships",
                            "desc": "Email invitations, platform-catalog template roles and ownership transfer.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/memberships"
                        },
                        {
                            "name": "Teams",
                            "desc": "Sub-groupings inside the organization for granular per-team ACL grants.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/teams"
                        },
                        {
                            "name": "Connections",
                            "desc": "Directional B2B connections between organizations and read-only SharedContainer grants.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/connections"
                        },
                        {
                            "name": "Billing",
                            "desc": "Plans, checkout, seats and idempotent subscription sync with Stripe.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/billing"
                        },
                        {
                            "name": "Webhooks",
                            "desc": "Verified ingestion of external events (Stripe) and HMAC-SHA256-signed outbound dispatch.",
                            "href": "https://api--ts-template.ezga.dev/docs/flows/webhooks"
                        }
                    ],
                    "deepLinks": [
                        {
                            "label": "Architecture overview",
                            "url": "https://api--ts-template.ezga.dev/docs/architecture/overview"
                        },
                        {
                            "label": "Data model",
                            "url": "https://api--ts-template.ezga.dev/docs/architecture/data-model"
                        },
                        {
                            "label": "Decisions (ADRs)",
                            "url": "https://api--ts-template.ezga.dev/docs/decisions/"
                        },
                        {
                            "label": "Business flows",
                            "url": "https://api--ts-template.ezga.dev/docs/flows/auth"
                        }
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js 22",
                        "Express 5",
                        "Clean Architecture",
                        "PostgreSQL",
                        "Prisma",
                        "Redis",
                        "BullMQ",
                        "MongoDB",
                        "Stripe",
                        "Multi-tenant",
                        "OpenAPI"
                    ]
                },
                {
                    "title": "financial-fns",
                    "kind": "TypeScript library · Open Source · Zero dependencies",
                    "desc": "Financial functions for TypeScript: exact decimal arithmetic with zero dependencies — loans, annuities, cash flows, depreciation, calendars, fixed income and treasury bills.",
                    "longDesc": "Financial library for TypeScript inspired by the ergonomics of `date-fns` and Excel function compatibility. Built on exact decimal arithmetic with zero external dependencies for loans, annuities, cash flows (`XIRR`/`XNPV`), depreciation, calendars, fixed income and treasury bills.\n\nThe package has no runtime dependencies. Decimal arithmetic is implemented by the library's own Decimal class, so applications do not need Decimal.js or another decimal package to use it.\n\nThe package has a frozen 1.x root export. It preserves legacy number/NaN behavior and offers additive *Strict APIs for explicit validation and structured solver results.",
                    "url": "https://github.com/iamezga/financial-fns",
                    "npmUrl": "https://www.npmjs.com/package/financial-fns",
                    "docsUrl": "https://iamezga.github.io/financial-fns/",
                    "featured": true,
                    "snippet": "import { xirr } from 'financial-fns'\n\nconst annualRate = xirr(\n  [-10000, 2750, 4250, 3250, 2750],\n  paymentDates,\n)\n\n// 0.3734… — annualized IRR",
                    "snippetName": "xirr.ts",
                    "installCmd": "npm install financial-fns",
                    "metrics": [
                        {
                            "value": "0",
                            "label": "External dependencies"
                        },
                        {
                            "value": "7",
                            "label": "Financial domains"
                        },
                        {
                            "value": "100%",
                            "label": "Exact decimal arithmetic"
                        },
                        {
                            "value": "ESM + CJS",
                            "label": "Dual support & strict types"
                        }
                    ],
                    "jumps": [
                        {
                            "label": "01 · Decimal Engine",
                            "id": "decimal-engine"
                        },
                        {
                            "label": "02 · Decisions (ADRs)",
                            "id": "adrs"
                        },
                        {
                            "label": "03 · Playground",
                            "id": "playground"
                        },
                        {
                            "label": "04 · Modules & Excel",
                            "id": "modules"
                        },
                        {
                            "label": "05 · Deep Dive",
                            "id": "deep-dive"
                        }
                    ],
                    "tabs": {
                        "solver": "XIRR Solver",
                        "daycount": "Day-Count",
                        "excel": "Excel parity"
                    },
                    "decimalDiagram": true,
                    "adrs": [
                        {
                            "title": "ADR-01 · Exact decimal arithmetic, zero dependencies",
                            "problem": "Floating-point numbers (IEEE 754) accumulate rounding errors over long iterations — 360-month loans or bond valuations carry cent-level drift — while importing a heavy decimal library bloats the bundle and adds dependency surface.",
                            "decision": "Implement a custom exact-decimal arithmetic core with zero third-party dependencies and native tree-shaking support.",
                            "tradeoff": "More complexity inside the math implementation versus using `decimal.js`, in exchange for full control over performance, zero transitive vulnerabilities and a minimal bundle."
                        },
                        {
                            "title": "ADR-02 · Pure functional immutable API (date-fns style)",
                            "problem": "Class-oriented or stateful financial libraries hinder functional composition, serialization and tree-shaking in modern applications.",
                            "decision": "Expose every calculation as a pure, deterministic, side-effect-free function (`xirr`, `xnpv`, `pmt`, `ipmt`, `ppmt`, `irr`, `npv`, etc.) with strict TypeScript typing.",
                            "tradeoff": "Explicit function signatures that require passing all parameters on every call, in exchange for total predictability, easy testing and dead-code elimination at build time."
                        },
                        {
                            "title": "ADR-03 · Robust convergence in iterative solvers (XIRR / IRR)",
                            "problem": "Computing IRR with irregular dates (`XIRR`) via pure Newton-Raphson can diverge or loop forever on unconventional cash flows or multiple sign changes.",
                            "decision": "Combine a smart initial guess with Newton-Raphson plus a bisection/Brent fallback with configurable tolerance and iteration cap.",
                            "tradeoff": "Slightly more code in the cash-flow solvers in exchange for guaranteed numerical stability and parity with Microsoft Excel results."
                        }
                    ],
                    "playground": true,
                    "closingNote": "Open source · MIT License · Available on npm as financial-fns",
                    "modules": [
                        {
                            "name": "Cash Flow",
                            "desc": "`xirr` · `xnpv` · `irr` · `npv` · `mirr` — investment evaluation with regular and irregular periods."
                        },
                        {
                            "name": "Loans",
                            "desc": "`pmt` · `ipmt` · `ppmt` · `cumipmt` · `cumprinc` — full amortization schedules with decimal precision."
                        },
                        {
                            "name": "Annuities",
                            "desc": "`fv` · `pv` · `nper` · `rate` · `fvschedule` — present value, future value and periodic rates."
                        },
                        {
                            "name": "Interest Rates",
                            "desc": "`effect` — exact conversion between nominal rate and effective annual rate (APY)."
                        },
                        {
                            "name": "Depreciation",
                            "desc": "`sln` · `ddb` · `syd` · `db` — straight-line, accelerated and sum-of-years depreciation."
                        },
                        {
                            "name": "Calendars",
                            "desc": "`yearfrac` and `30/360`, `Actual/360`, `Actual/365`, `Actual/Actual` bases — standard banking year fractions."
                        },
                        {
                            "name": "Fixed Income & T-Bills",
                            "desc": "`treasuryBill*` · `price` · `yield` — sovereign debt and bond valuation."
                        }
                    ],
                    "deepLinks": [
                        {
                            "label": "README & API Docs ↗",
                            "url": "https://github.com/iamezga/financial-fns/blob/main/README.md"
                        },
                        {
                            "label": "NPM Package ↗",
                            "url": "https://www.npmjs.com/package/financial-fns"
                        },
                        {
                            "label": "Changelog (v1.1.0) ↗",
                            "url": "https://github.com/iamezga/financial-fns/blob/main/CHANGELOG.md"
                        },
                        {
                            "label": "Test Suite ↗",
                            "url": "https://github.com/iamezga/financial-fns/tree/main/tests"
                        }
                    ],
                    "blocks": [
                        {
                            "title": "XIRR Solver — Newton-Raphson with fallback",
                            "tab": "solver",
                            "body": "`xirrStrict` solves for the rate that zeroes the XNPV of a series of dated cash flows. It starts from an initial guess and iterates with Newton-Raphson; if the method diverges or there is no sign change in the interval, it falls back to bisection/Brent. The result is a structured `SolverResult` with `status`, `root` and iterations — never a silent `NaN` in the strict variant.",
                            "diagram": {
                                "type": "mermaid",
                                "code": "flowchart TD\n  A[\"cashFlows + dates\"] --> B[\"initial guess\"]\n  B --> C{\"Newton-Raphson\"}\n  C -->|\"|f(x)| ≤ tolerance\"| D[\"SolverResult\"<br/>converged\"]\n  C -->|\"diverges / no sign change\"| E[\"bisection · Brent fallback\"]\n  E --> D\n  C -->|\"max iterations\"| F[\"status: not-converged\"]",
                                "foot": "the legacy API returns number/NaN; *Strict returns a SolverResult with explicit status"
                            },
                            "items": [
                                "Newton-Raphson converges in a few iterations for conventional flows; the fallback guarantees a result or an explicit `not-converged` on pathological cases.",
                                "Tolerance and iteration cap are configurable via `FunctionOptions` — the solver is deterministic for a given input.",
                                "Verified parity against Excel: the repo's golden vectors include `XIRR`/`IRR` cases compared against spreadsheet results."
                            ]
                        },
                        {
                            "title": "Day-count conventions",
                            "tab": "daycount",
                            "body": "`dayCountFractionStrict` computes the year fraction elapsed between two UTC dates under the declared financial convention — the same period can be worth 0.4959 or 0.5028 depending on the basis, which directly impacts money-market versus bond interest.",
                            "table": {
                                "columns": [
                                    "Convention",
                                    "Year fraction",
                                    "Typical use"
                                ],
                                "rows": [
                                    [
                                        "actual/360",
                                        "0.502778",
                                        "Money market · loans"
                                    ],
                                    [
                                        "actual/365-fixed",
                                        "0.495890",
                                        "UK/US corporate bonds"
                                    ],
                                    [
                                        "actual/actual-isda",
                                        "0.495890",
                                        "Bonds · ISDA real/real"
                                    ],
                                    [
                                        "30/360-us",
                                        "0.500000",
                                        "US standard bonds"
                                    ],
                                    [
                                        "30/360-eu",
                                        "0.500000",
                                        "European markets"
                                    ],
                                    [
                                        "30e/360",
                                        "0.500000",
                                        "Eurobonds · 30E/360"
                                    ]
                                ]
                            },
                            "items": [
                                "All 6 conventions are explicit — there is no silent default: the caller declares `convention` in `DayCountOptions`.",
                                "Dates are always UTC: `dayCountByDate`/`dayCountByDateTime` normalize calendar components without timezone surprises."
                            ]
                        },
                        {
                            "title": "Excel parity (EN / ES)",
                            "tab": "excel",
                            "body": "Every function is validated against reference results from financial spreadsheets — the parity lets you migrate Excel models to TypeScript without re-checking assumptions.",
                            "table": {
                                "columns": [
                                    "financial-fns",
                                    "Excel EN",
                                    "Excel ES"
                                ],
                                "rows": [
                                    [
                                        "xirr",
                                        "=XIRR",
                                        "=TIR.NO.PER"
                                    ],
                                    [
                                        "irr",
                                        "=IRR",
                                        "=TIR"
                                    ],
                                    [
                                        "npv",
                                        "=NPV",
                                        "=VNA"
                                    ],
                                    [
                                        "xnpv",
                                        "— (custom)",
                                        "—"
                                    ],
                                    [
                                        "pmt",
                                        "=PMT",
                                        "=PAGO"
                                    ],
                                    [
                                        "ipmt",
                                        "=IPMT",
                                        "=INTERES.PAGO"
                                    ],
                                    [
                                        "ppmt",
                                        "=PPMT",
                                        "=PAGO.INT.DE.P"
                                    ],
                                    [
                                        "fv",
                                        "=FV",
                                        "=VF"
                                    ],
                                    [
                                        "pv",
                                        "=PV",
                                        "=VA"
                                    ],
                                    [
                                        "nper",
                                        "=NPER",
                                        "=NPER"
                                    ],
                                    [
                                        "rate",
                                        "=RATE",
                                        "=TASA"
                                    ],
                                    [
                                        "effect",
                                        "=EFFECT",
                                        "=INT.EFECTIVO"
                                    ]
                                ]
                            },
                            "items": [
                                "Sign and timing conventions (`dueDateType` 0/1) follow the Excel model — results are directly comparable.",
                                "The `*Strict` variants add explicit validation and structured `SolverResult` on top of the legacy number/NaN behavior."
                            ]
                        }
                    ],
                    "highlights": [
                        {
                            "lead": "Verified parity against Excel:",
                            "text": "Every function is validated against reference results from financial spreadsheets to guarantee consistency in audits and migrations."
                        },
                        {
                            "lead": "Zero accumulated precision errors:",
                            "text": "Decimal normalization prevents cent-level drift in long amortization schedules or compound interest calculations."
                        },
                        {
                            "lead": "Native tree-shaking:",
                            "text": "Importing `import { xirr } from 'financial-fns'` bundles only the code needed for that function and its decimal core."
                        }
                    ],
                    "factsTitle": "Stack & decisions",
                    "facts": [
                        {
                            "k": "Language",
                            "v": "TypeScript (strict)"
                        },
                        {
                            "k": "Dependencies",
                            "v": "0 (zero-deps)"
                        },
                        {
                            "k": "Distribution",
                            "v": "ESM + CJS + .d.ts"
                        },
                        {
                            "k": "Runtimes",
                            "v": "Node · Bun · Deno · Browser"
                        },
                        {
                            "k": "Testing",
                            "v": "Jest · Excel parity"
                        },
                        {
                            "k": "License",
                            "v": "Open Source"
                        }
                    ],
                    "roadmap": [
                        "French (EMI) and German amortization",
                        "Indexed variable rates with resets",
                        "Leasing with residual value",
                        "Effective cost TCEA / APR",
                        "Loan ledger and prepayment",
                        "Revolving credit and minimum payment"
                    ],
                    "tags": [
                        "TypeScript",
                        "Node.js ≥ 20",
                        "ESM + CJS",
                        "npm",
                        "Zero dependencies"
                    ]
                },

                {
                    "title": "Project two",
                    "desc": "Project description coming soon."
                },
                {
                    "title": "Project three",
                    "desc": "Project description coming soon."
                }
            ] as ProjectCard[]
        },
        "contact": {
            "index": "04",
            "titleA": "Have a project",
            "titleB": "in mind?",
            "sub": "I'm open to new opportunities, collaborations, or just chatting about tech. Reach out.",
            "copy": "Copy email",
            "copied": "Copied!",
            "github": "GitHub",
            "linkedin": "LinkedIn"
        },
        "footer": {
            "rights": "All rights reserved.",
            "made": "Built with React + Vite"
        }
    }
};

export type Translations = (typeof translations)["es"];

export type Lang = "es" | "en";

export const translations = {
    es: {
        nav: {
            skip: "Saltar al contenido",
            about: "Sobre mí",
            stack: "Stack",
            projects: "Proyectos",
            contact: "Contacto"
        },
        hero: {
            eyebrow: "Disponible para nuevos proyectos",
            greeting: "Hola, soy",
            nameFirst: "Ezequiel",
            nameLast: "Garay",
            roles: ["Fullstack Developer", "Backend-Leaning Fullstack"],
            desc: "Diseño y construyo sistemas backend robustos y productos end-to-end. 6 años convirtiendo ideas en software que funciona en producción.",
            ctaProjects: "Ver proyectos",
            ctaContact: "Contactar",
            stats: [{ num: "6+", lbl: "años de experiencia" }]
        },
        about: {
            index: "01",
            title: "Sobre mí",
            cardRole: "Fullstack Developer",
            facts: [
                { k: "Ubicación", v: "Barcelona, España" },
                { k: "Rol", v: "Fullstack Developer" },
                { k: "Enfoque", v: "Backend & Arquitectura" },
                { k: "Pasión extra", v: "Trompeta" }
            ],
            p1: "Soy de Santiago del Estero, Argentina, y vivo en Barcelona desde 2017. Más allá del código, soy músico: toco la trompeta desde muy pequeño, una disciplina que me enseñó el valor de la constancia, la escucha y el trabajo en equipo.",
            p2: "Empecé a programar por pura curiosidad y como hobby, hasta que las horas frente al editor dejaron claro que había encontrado mi vocación profesional.",
            p3: "Hoy cuento con más de 6 años de experiencia diseñando arquitectura, lógica de negocio y sistemas backend escalables. Aunque el backend es mi terreno favorito, en cada etapa he trabajado como fullstack — asumiendo productos completos de punta a punta, desde el modelo de datos hasta la interfaz final.",
            p4: "Me motiva resolver problemas complejos con soluciones simples, optimizar procesos críticos y seguir aprendiendo cada día.",
            expTitle: "Experiencia",
            visitSite: "Visitar sitio",
            exp: [
                {
                    period: "2024 — Presente",
                    role: "Lead Backend & Systems Developer",
                    org: "Grupo Konector",
                    url: "https://konector.com/",
                    dateRange: "Mar 2024 – Presente",
                    desc: "Único desarrollador a cargo de la arquitectura, bases de datos, servicios backend e interfaces de gestión de la división energética del grupo. Diseño y mantengo las APIs REST principales, motores de precios, portales web y pipelines de automatización que alimentan múltiples plataformas desarrolladas por otros equipos del grupo (Solve The X y SucaSuc).",
                    hits: [
                        {
                            lead: "Comparador de energía y motor de precios:",
                            text: "Rediseño de la arquitectura del motor centralizado de comparación de tarifas y las consultas de base de datos, reduciendo los tiempos de respuesta un **96%** (20x más rápido) y el procesamiento de cargas masivas de tarifas un **90%** en todas las marcas del grupo."
                        },
                        {
                            lead: "Modernización de API, seguridad y observabilidad:",
                            text: "Refactorización de la API REST principal bajo un estándar JSON estricto, implementando control de acceso basado en roles (RBAC), auditoría de peticiones por consumidor y colas resilientes de sincronización con el CRM con reintentos automáticos."
                        },
                        {
                            lead: "Scraping automatizado y sincronización ERP:",
                            text: "Desarrollo de servicio de scraping con TypeScript y Puppeteer desplegado vía CI/CD en AWS EC2 (Dokku) y S3 para extraer cláusulas legales y sincronizar estados de contratos con Microsoft Business Central durante una migración en producción sin interrupciones del servicio."
                        },
                        {
                            lead: "Portales comerciales y cumplimiento normativo:",
                            text: "Desarrollo y mantenimiento de interfaces frontend para agentes comerciales, paneles de backoffice, flujos de firma digital de contratos (SMS/email) y módulos automatizados de anonimización de datos (RGPD/LOPD) para los departamentos legal y de RRHH."
                        }
                    ],
                    tags: [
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
                    milestone: false
                },
                {
                    period: "2021 — 2024",
                    role: "Fullstack Developer",
                    org: "Solve The X",
                    url: "https://solvethex.com/",
                    dateRange: "Sep 2021 – Mar 2024",
                    desc: "Agencia de desarrollo de software dentro del Grupo Konector, dedicada a la creación de plataformas web a medida y APIs REST para distintas empresas del ecosistema del grupo.",
                    hits: [
                        {
                            lead: "Plataforma financiera central:",
                            text: "Lideré el desarrollo end-to-end (API REST y frontend de backoffice) de un sistema de gestión de créditos que cubría alta de clientes, concesión de préstamos, gestión de cobros, liquidaciones y control de inventario de bienes en garantía."
                        },
                        {
                            lead: "Cumplimiento y reportes:",
                            text: "Construí pipelines automatizados de reportes y documentación para auditorías financieras y control regulatorio, junto con una wiki interna sobre procesos de negocio y estándares operativos."
                        },
                        {
                            lead: "Gestión de incidencias:",
                            text: "Diseño y mantenimiento de módulos de seguimiento de incidencias y herramientas internas para agilizar la operativa diaria entre distintas unidades de negocio."
                        }
                    ],
                    tags: [
                        "TypeScript",
                        "Node.js",
                        "Vue",
                        "Svelte",
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Sentry"
                    ],
                    milestone: false
                },
                {
                    period: "2021",
                    role: "Fullstack Developer",
                    org: "Coometas",
                    url: "https://coometas.com/",
                    dateRange: "Feb 2021 – Sep 2021",
                    desc: "Plataforma de impacto social que conecta ONGs, comercios locales y familias vulnerables para digitalizar la ayuda alimentaria mediante bonos móviles. Como único desarrollador del equipo, asumí la ejecución técnica tanto de la app móvil como del backoffice de gestión.",
                    hits: [
                        {
                            lead: "Motor de bonos digitales:",
                            text: "Desarrollé un sistema de bonos digitales que permitía a los beneficiarios canjear paquetes de alimentos directamente en comercios de proximidad; una funcionalidad clave que adaptó la plataforma a las necesidades de las ONGs y se convirtió en su modelo de negocio principal."
                        },
                        {
                            lead: "App móvil multiplataforma:",
                            text: "Construcción y mantenimiento de la aplicación para iOS y Android con React Native, integrando Stripe para la gestión de pagos."
                        },
                        {
                            lead: "Backoffice de gestión:",
                            text: "Desarrollo del panel web de administración en PHP, Vue y SQL para gestionar comercios adheridos, distribución de ayudas y operativa de usuarios."
                        }
                    ],
                    tags: ["React Native", "PHP", "Vue", "SQL", "Stripe"],
                    milestone: false
                },
                {
                    period: "2017 — 2020",
                    role: "De hobby a profesión",
                    org: "Formación autodidacta & Bootcamp intensivo",
                    url: "",
                    dateRange: "2017 – 2020",
                    desc: "Tras años aprendiendo programación de forma autodidacta en mi tiempo libre, decidí dar el salto profesional en Barcelona mediante un programa intensivo de ingeniería de software de 7 meses a tiempo completo (9h diarias).",
                    hits: [
                        {
                            lead: "Inmersión práctica intensiva:",
                            text: "Desarrollo de más de 60 proyectos basados en casos reales de negocio, abarcando arquitectura web, diseño de bases de datos relacionales y no relacionales, y múltiples lenguajes de programación."
                        },
                        {
                            lead: "Mentalidad de ingeniería:",
                            text: "Consolidación de fundamentos sólidos en estructuras de datos, control de versiones, buenas prácticas de código y resolución autónoma de problemas antes de incorporarme al sector profesional."
                        }
                    ],
                    tags: [
                        "JavaScript",
                        "TypeScript",
                        "Node.js",
                        "PHP",
                        "SQL",
                        "MongoDB",
                        "Git"
                    ],
                    milestone: false
                }
            ]
        },
        stack: {
            index: "02",
            title: "Stack & Habilidades",
            groups: [
                {
                    name: "Core",
                    items: ["Node.js", "TypeScript", "JavaScript", "PHP"]
                },
                {
                    name: "Frontend",
                    items: ["React", "Vue", "React Native"]
                },
                {
                    name: "Datos",
                    items: ["PostgreSQL", "MongoDB", "Redis", "Cassandra"]
                },
                {
                    name: "Infra & Tools",
                    items: ["AWS", "Docker", "Dokku", "Git"]
                },
                {
                    name: "AI-Native",
                    items: ["Devin", "Claude", "GitHub Copilot", "Cursor"]
                },
                {
                    name: "Observabilidad",
                    items: ["Sentry", "Grafana", "Axiom"]
                }
            ]
        },
        projects: {
            index: "03",
            title: "Proyectos",
            soon: "Próximamente",
            cards: [
                {
                    title: "Proyecto uno",
                    desc: "Descripción del proyecto próximamente."
                },
                {
                    title: "Proyecto dos",
                    desc: "Descripción del proyecto próximamente."
                },
                {
                    title: "Proyecto tres",
                    desc: "Descripción del proyecto próximamente."
                }
            ]
        },
        contact: {
            index: "04",
            titleA: "¿Tienes un proyecto",
            titleB: "en mente?",
            sub: "Estoy abierto a nuevas oportunidades, colaboraciones o simplemente a charlar de tecnología. Escríbeme.",
            copy: "Copiar email",
            copied: "¡Copiado!",
            github: "GitHub",
            linkedin: "LinkedIn"
        },
        footer: {
            rights: "Todos los derechos reservados.",
            made: "Hecho con React + Vite"
        }
    },
    en: {
        nav: {
            skip: "Skip to content",
            about: "About",
            stack: "Stack",
            projects: "Projects",
            contact: "Contact"
        },
        hero: {
            eyebrow: "Available for new projects",
            greeting: "Hi, I'm",
            nameFirst: "Ezequiel",
            nameLast: "Garay",
            roles: ["Fullstack Developer", "Backend-Leaning Fullstack"],
            desc: "I design and build robust backend systems and end-to-end products. 6 years turning ideas into software that runs in production.",
            ctaProjects: "View projects",
            ctaContact: "Get in touch",
            stats: [{ num: "6+", lbl: "years of experience" }]
        },
        about: {
            index: "01",
            title: "About me",
            cardRole: "Fullstack Developer",
            facts: [
                { k: "Location", v: "Barcelona, Spain" },
                { k: "Role", v: "Fullstack Developer" },
                { k: "Focus", v: "Backend & Architecture" },
                { k: "Side passion", v: "Trumpet" }
            ],
            p1: "I'm originally from Santiago del Estero, Argentina, and have been living in Barcelona since 2017. Outside of tech, I'm a musician — I've played the trumpet since childhood, a discipline that taught me the value of consistency, active listening, and teamwork.",
            p2: "I started coding out of pure curiosity as a hobby, until the hours spent building things made it clear I had found my career path.",
            p3: "Today, I bring over 6 years of experience designing software architecture, business logic, and scalable backend systems. While backend is my main passion, I've worked end-to-end as a fullstack developer across every role — owning products from database design to the final user interface.",
            p4: "I thrive on turning complex operational challenges into clean, fast solutions and continuously evolving as an engineer.",
            expTitle: "Experience",
            visitSite: "Visit website",
            exp: [
                {
                    period: "2024 — Present",
                    role: "Lead Backend & Systems Developer",
                    org: "Grupo Konector",
                    url: "https://konector.com/",
                    dateRange: "Mar 2024 – Present",
                    desc: "Sole developer owning the architecture, databases, core backend services, and management interfaces for the group's energy division. I build and maintain the central REST APIs, pricing engines, web portals, and automation pipelines consumed across multiple platforms developed by partner teams (Solve The X and SucaSuc).",
                    hits: [
                        {
                            lead: "Energy Comparator & Pricing Engine:",
                            text: "Re-architected the centralized rate comparison engine and database queries — reducing comparison response times by **96%** (20x faster) and cutting bulk tariff upload processing times by **90%** across all group brands."
                        },
                        {
                            lead: "API Modernization, Security & Observability:",
                            text: "Refactored the core legacy REST API into a strict JSON standard, implementing granular role-based access control (RBAC), per-consumer request auditing, and resilient asynchronous CRM lead sync queues with automated retries."
                        },
                        {
                            lead: "Automated Scraping & ERP Sync:",
                            text: "Built a TypeScript/Puppeteer scraping service deployed via CI/CD on AWS EC2 (Dokku) and S3 to extract legal clauses and sync contract statuses with Microsoft Business Central during a live zero-downtime ERP migration."
                        },
                        {
                            lead: "Web Portals & Compliance:",
                            text: "Built and maintained frontend interfaces for commercial agents, backoffice dashboards, digital contract signing workflows (SMS/email), and automated GDPR data anonymization modules for legal and HR compliance."
                        }
                    ],
                    tags: [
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
                    milestone: false
                },
                {
                    period: "2021 — 2024",
                    role: "Fullstack Developer",
                    org: "Solve The X",
                    url: "https://solvethex.com/",
                    dateRange: "Sep 2021 – Mar 2024",
                    desc: "Software development agency within Grupo Konector, building custom web platforms and REST APIs for multiple companies across the group's ecosystem.",
                    hits: [
                        {
                            lead: "Core Financial Platform:",
                            text: "Led the end-to-end development (REST API and backoffice frontend) of a credit management system handling customer onboarding, loan origination, collections, settlements, and collateral inventory tracking."
                        },
                        {
                            lead: "Compliance & Reporting:",
                            text: "Built automated reporting and documentation pipelines tailored for financial audits and regulatory compliance, alongside an internal wiki documenting business workflows and operational standards."
                        },
                        {
                            lead: "Incident & Lifecycle Management:",
                            text: "Designed and maintained incident tracking modules and internal tools to streamline daily operations across different business units."
                        }
                    ],
                    tags: [
                        "TypeScript",
                        "Node.js",
                        "Vue",
                        "Svelte",
                        "PostgreSQL",
                        "MongoDB",
                        "Redis",
                        "Sentry"
                    ],
                    milestone: false
                },
                {
                    period: "2021",
                    role: "Fullstack Developer",
                    org: "Coometas",
                    url: "https://coometas.com/",
                    dateRange: "Feb 2021 – Sep 2021",
                    desc: "Social-impact platform connecting NGOs, local businesses, and vulnerable families to digitize food aid through mobile vouchers. As the sole developer on the team, I owned the technical execution across the mobile app and management backoffice.",
                    hits: [
                        {
                            lead: "Digital Voucher Engine:",
                            text: "Engineered a cashless voucher system enabling beneficiaries to redeem food packages directly at local shops — a core technical capability that aligned the platform with NGO requirements and became its primary business model."
                        },
                        {
                            lead: "Cross-Platform Mobile App:",
                            text: "Built and maintained the iOS and Android application using React Native, integrating Stripe for payment processing."
                        },
                        {
                            lead: "Management Backoffice:",
                            text: "Developed the web administration panel in PHP, Vue, and SQL to manage partner merchants, aid distribution, and user operations."
                        }
                    ],
                    tags: ["React Native", "PHP", "Vue", "SQL", "Stripe"],
                    milestone: false
                },
                {
                    period: "2017 — 2020",
                    role: "From Hobby to Profession",
                    org: "Self-Taught & Intensive Engineering Bootcamp",
                    url: "",
                    dateRange: "2017 – 2020",
                    desc: "After years of self-taught coding in my spare time, I made the leap into professional software development in Barcelona through a 7-month, full-time intensive engineering program (40+ hours/week).",
                    hits: [
                        {
                            lead: "Hands-On Project Immersion:",
                            text: "Built over 60 projects modeled after real-world business scenarios, spanning fullstack web architecture, relational and NoSQL database design, and multiple programming paradigms."
                        },
                        {
                            lead: "Engineering Foundations:",
                            text: "Solidified core principles in data modeling, clean code practices, version control, and autonomous problem-solving ahead of my first production role."
                        }
                    ],
                    tags: [
                        "JavaScript",
                        "TypeScript",
                        "Node.js",
                        "PHP",
                        "SQL",
                        "MongoDB",
                        "Git"
                    ],
                    milestone: false
                }
            ]
        },
        stack: {
            index: "02",
            title: "Stack & Skills",
            groups: [
                {
                    name: "Core",
                    items: ["Node.js", "TypeScript", "JavaScript", "PHP"]
                },
                {
                    name: "Frontend",
                    items: ["React", "Vue", "React Native"]
                },
                {
                    name: "Data",
                    items: ["PostgreSQL", "MongoDB", "Redis", "Cassandra"]
                },
                {
                    name: "Infra & Tools",
                    items: ["AWS", "Docker", "Dokku", "Git"]
                },
                {
                    name: "AI-Native",
                    items: ["Devin", "Claude", "GitHub Copilot", "Cursor"]
                },
                {
                    name: "Observability",
                    items: ["Sentry", "Grafana", "Axiom"]
                }
            ]
        },
        projects: {
            index: "03",
            title: "Projects",
            soon: "Coming soon",
            cards: [
                {
                    title: "Project one",
                    desc: "Project description coming soon."
                },
                {
                    title: "Project two",
                    desc: "Project description coming soon."
                },
                {
                    title: "Project three",
                    desc: "Project description coming soon."
                }
            ]
        },
        contact: {
            index: "04",
            titleA: "Have a project",
            titleB: "in mind?",
            sub: "I'm open to new opportunities, collaborations, or just chatting about tech. Reach out.",
            copy: "Copy email",
            copied: "Copied!",
            github: "GitHub",
            linkedin: "LinkedIn"
        },
        footer: {
            rights: "All rights reserved.",
            made: "Built with React + Vite"
        }
    }
};

export type Translations = (typeof translations)["es"];

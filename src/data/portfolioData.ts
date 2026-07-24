import { ExperienceItem, CompetencyGroup, PerformanceMetric } from '../types';
import profileAvatar from '../assets/images/IMG_1958.PNG';

export const personalInfo = {
  fullName: 'Eimer Antonio Sánchez Carreño',
  displayName: 'Eimer Antonio Sánchez',
  role: 'QA Engineer · Performance & Test Automation',
  tagline: 'QA Engineer · Performance & Test Automation',
  bio: 'QA Engineer especializado en Performance y Test Automation con más de 7 años en aseguramiento de calidad en entornos distribuidos y microservicios. Experiencia diseñando frameworks de automatización (Playwright, Cypress, TypeScript, Ruby, Behave) e implementando pruebas de rendimiento (JMeter, K6, Gatling, Locust, NeoLoad). Experiencia en quality gates (Jenkins, GitHub Actions), observabilidad (Datadog, Sentry, Grafana, Rapid7, X-Ray, AWS CloudWatch) y dominios de banca, factoring/confirming, seguros y plataformas B2B.',
  location: 'Madrid, Cundinamarca, Colombia',
  phone: '+57 3175769060',
  email: 'eimer.sanchez@outlook.com',
  github: '',
  linkedin: 'https://www.linkedin.com/in/eimer-sanchez/',
  availability: 'Disponible para consultoría y proyectos de alta complejidad técnica',
  avatarUrl: profileAvatar,
};

export const statsMetrics: PerformanceMetric[] = [
  {
    title: '7+ Años',
    value: '7+',
    label: 'Experiencia Profesional',
    description:
      'Aseguramiento de calidad en entornos distribuidos, microservicios y plataformas B2B.',
  },
  {
    title: '30% Mejora',
    value: '30%',
    label: 'Reducción de Tiempos',
    description:
      'Optimización de scripts de performance reduciendo tiempos de ejecución aproximadamente un 30%.',
  },
  {
    title: 'Microservicios',
    value: 'Expert',
    label: 'Arquitectura Distribuida',
    description:
      'Pruebas de carga, estrés, volumen y escalabilidad en microservicios y core banking.',
  },
  {
    title: 'Observabilidad',
    value: 'APM',
    label: 'Monitoreo Proactivo',
    description:
      'Detección temprana de incidentes con Datadog, Sentry, Grafana, Rapid7, X-Ray y CloudWatch.',
  },
];

export const competencyGroups: CompetencyGroup[] = [
  {
    category: 'Pruebas de Rendimiento',
    description: 'Simulación de carga, estrés, volumen y escalabilidad en plataformas de alto tráfico.',
    skills: [
      { name: 'Apache JMeter', description: 'Pruebas de carga, estrés, volumen y escalabilidad.' },
      { name: 'Gatling', description: 'Pruebas de rendimiento para arquitecturas de microservicios.' },
      { name: 'Locust', description: 'Escenarios de carga basados en comportamiento de usuario.' },
      { name: 'K6', description: 'Pruebas de rendimiento integrables en pipelines CI/CD.' },
      { name: 'NeoLoad', description: 'Pruebas de rendimiento empresariales.' },
      { name: 'SiteSpeed.io', description: 'Análisis de rendimiento web y métricas front-end.' },
      { name: 'WAPT Pro', description: 'Herramienta de pruebas de rendimiento.' },
    ],
  },
  {
    category: 'Automatización y QA',
    description: 'Frameworks de automatización, validación funcional y enfoques BDD.',
    skills: [
      { name: 'Playwright', description: 'Frameworks de automatización E2E con TypeScript.' },
      { name: 'Cypress', description: 'Automatización E2E de frontend.' },
      { name: 'Selenium', description: 'Automatización de pruebas funcionales.' },
      { name: 'Cucumber', description: 'Automatización con enfoque BDD y Gherkin.' },
      { name: 'Behave', description: 'Automatización con enfoque BDD.' },
      { name: 'Pytest', description: 'Automatización y validación en Python.' },
      { name: 'Postman', description: 'Pruebas y validación de APIs.' },
      { name: 'BDD', description: 'Diseño de pruebas alineadas a criterios de aceptación.' },
    ],
  },
  {
    category: 'Observabilidad y Monitoreo',
    description: 'Monitoreo de salud, rendimiento y trazabilidad de servicios críticos.',
    skills: [
      { name: 'Datadog', description: 'Monitoreo de rendimiento y salud de servicios.' },
      { name: 'Sentry', description: 'Detección temprana de errores e incidentes.' },
      { name: 'Rapid7', description: 'Monitoreo y fortalecimiento de la estrategia de calidad.' },
      { name: 'Grafana', description: 'Visualización de métricas de rendimiento en tiempo real.' },
      { name: 'X-Ray', description: 'Trazabilidad de incidentes y cuellos de botella.' },
      { name: 'AWS CloudWatch', description: 'Monitoreo de servicios en AWS.' },
    ],
  },
  {
    category: 'DevOps y CI/CD',
    description: 'Quality gates e integración de calidad en pipelines de entrega continua.',
    skills: [
      { name: 'Docker', description: 'Contenerización de entornos y herramientas de prueba.' },
      { name: 'Git', description: 'Control de versiones y colaboración en equipos ágiles.' },
      { name: 'Jenkins', description: 'Quality gates y ejecución de suites en pipelines.' },
      { name: 'GitHub Actions', description: 'Automatización de CI/CD y bloqueo de releases.' },
    ],
  },
  {
    category: 'Gestión Ágil',
    description: 'Colaboración multidisciplinaria y seguimiento del ciclo de vida de defectos.',
    skills: [
      { name: 'Scrum', description: 'Entrega continua de valor en equipos multidisciplinarios.' },
      { name: 'Jira', description: 'Seguimiento estructurado de defectos y trazabilidad.' },
      { name: 'Confluence', description: 'Documentación de estrategias y casos de prueba.' },
    ],
  },
  {
    category: 'Backend y Lenguajes',
    description: 'Soporte a servicios backend y scripts de automatización.',
    skills: [
      { name: 'Python (FastAPI)', description: 'Optimización y validación de servicios backend.' },
      { name: 'TypeScript', description: 'Automatización con Playwright/Cypress y scripts de prueba.' },
      { name: 'Ruby', description: 'Frameworks de automatización de API.' },
      { name: 'SQL', description: 'Consulta y validación de datos.' },
    ],
  },
  {
    category: 'Arquitectura de Software',
    description: 'Aseguramiento de calidad en sistemas distribuidos.',
    skills: [
      { name: 'Microservicios', description: 'Validación de capacidad, escalabilidad y resiliencia.' },
      { name: 'Aseguramiento de Calidad (QA)', description: 'Estrategias de calidad alineadas al negocio.' },
    ],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 'inetum',
    period: 'Dic 2025 – Jun 2026',
    company: 'Inetum (outsourcing for Monokera)',
    role: 'Senior QA Engineer',
    summary:
      'Estrategia de pruebas funcionales, frameworks de automatización (Playwright/Ruby) y quality gates para la plataforma B2B de Monokera.',
    keyAchievements: [
      'Definí y ejecuté la estrategia de pruebas funcionales para la plataforma B2B de Monokera (API y UI), validando criterios de aceptación antes de cada release.',
      'Lideré la migración de Cypress a Playwright (TypeScript) para pruebas E2E del frontend de Monokera y diseñé un framework Playwright adicional para su landing page, reduciendo falsos positivos en pipelines Jenkins y GitHub Actions.',
      'Construí y mantuve un framework de automatización de API en Ruby para los servicios de Monokera, estandarizando la regresión y reduciendo el esfuerzo manual del equipo.',
      'Implementé quality gates en Jenkins y GitHub Actions para ejecutar las suites Playwright y Ruby en cada deploy de Monokera, bloqueando releases ante fallos críticos.',
      'Monitoreé rendimiento y salud de servicios de Monokera con Datadog, Sentry y Rapid7, acelerando la detección temprana de incidentes.',
    ],
    techStack: [
      'Playwright',
      'Cypress',
      'TypeScript',
      'Ruby',
      'Jenkins',
      'GitHub Actions',
      'Datadog',
      'Sentry',
      'Rapid7',
    ],
    impactMetric: 'Quality gates en Jenkins y GitHub Actions',
  },
  {
    id: 'simetrik',
    period: 'Oct 2024 – Oct 2025',
    company: 'Simetrik',
    role: 'QA Engineer',
    summary:
      'Estrategia de pruebas del módulo de conciliaciones con Behave (BDD), Pytest y monitoreo en AWS CloudWatch.',
    keyAchievements: [
      'Definí la estrategia de pruebas para el módulo de conciliaciones, cubriendo escenarios API y UI con Behave (BDD) priorizados por criticidad de negocio.',
      'Diseñé, ejecuté y documenté casos de prueba manuales y automatizados para flujos críticos de conciliaciones, reduciendo el riesgo de defectos en producción.',
      'Desarrollé y mantuve scripts de automatización funcional y de regresión con Behave y Pytest (API y UI), acortando ciclos de validación.',
      'Gestioné el ciclo de vida de defectos en Jira y monitoreé servicios con AWS CloudWatch, mejorando trazabilidad y detección de anomalías durante las validaciones.',
    ],
    techStack: ['Behave', 'Pytest', 'BDD', 'Jira', 'AWS CloudWatch'],
    impactMetric: 'Menor riesgo de defectos en producción',
  },
  {
    id: 'klym',
    period: 'Sep 2021 – Jul 2024',
    company: 'Klym',
    role: 'QA Performance Engineer',
    summary:
      'Pruebas de carga, estrés, volumen y escalabilidad sobre microservicios de factoring y confirming.',
    keyAchievements: [
      'Diseñé y ejecuté pruebas de carga, estrés, volumen y escalabilidad con JMeter, Gatling, Locust, k6 y SiteSpeed.io (Selenium) sobre microservicios de factoring y confirming; optimicé scripts de performance reduciendo tiempos de ejecución aproximadamente un 30%.',
      'Analicé métricas de infraestructura y rendimiento (CPU, memoria, latencia, throughput) e identifiqué cuellos de botella en base de datos que limitaban la capacidad de procesamiento.',
      'Elaboré reportes de performance para el Product Owner con hallazgos y recomendaciones técnicas de capacidad y rendimiento.',
      'Trabajé con Backend y DevOps optimizando servicios Python (FastAPI) de factoring y confirming, abordando cuellos de botella de base de datos detectados en pruebas de carga.',
      'Monitoreé servicios críticos con Grafana, X-Ray y AWS CloudWatch, enfocándome en incidentes de tiempos altos de respuesta y mejorando la trazabilidad en tiempo real.',
    ],
    techStack: [
      'JMeter',
      'Gatling',
      'Locust',
      'k6',
      'SiteSpeed.io',
      'Grafana',
      'X-Ray',
      'AWS CloudWatch',
      'Python',
      'FastAPI',
    ],
    impactMetric: '≈30% reducción en tiempos de ejecución',
  },
  {
    id: 'choucair',
    period: 'Feb 2019 – Ago 2021',
    company: 'Choucair Testing',
    role: 'Performance QA Analyst',
    summary:
      'Pruebas de rendimiento sobre core banking para Itaú, Davivienda, Banco Agrario y Bancolombia.',
    keyAchievements: [
      'Diseñé y ejecuté pruebas de rendimiento sobre sistemas de core banking para clientes bancarios (Itaú, Davivienda, Banco Agrario, Bancolombia) en proyectos de outsourcing, usando JMeter, WAPT Pro, NeoLoad y SiteSpeed.io (Selenium) según el stack de cada entidad.',
      'Adapté scripts y escenarios de carga, estrés y capacidad a arquitecturas heterogéneas por banco, y elaboré reportes técnicos para los Product Owners con recomendaciones previas a producción.',
    ],
    techStack: ['JMeter', 'WAPT Pro', 'NeoLoad', 'SiteSpeed.io', 'Selenium'],
    impactMetric: 'Validación pre-producción en banca',
  },
  {
    id: 'sanamedic',
    period: 'May 2017 – May 2018',
    company: 'Sanamedic IPS',
    role: 'Systems Engineer',
    summary: 'Experiencia adicional en administración de infraestructura tecnológica.',
    keyAchievements: [
      'Administré infraestructura tecnológica y servicios de información para continuidad operativa.',
    ],
    techStack: ['Infraestructura', 'Sistemas'],
  },
  {
    id: 'elictel',
    period: 'Mar 2016 – Mar 2017',
    company: 'Elictel Ingeniería S.A.S.',
    role: 'Functional Testing Analyst',
    summary: 'Experiencia adicional en pruebas funcionales.',
    keyAchievements: [
      'Diseñé y ejecuté casos de prueba funcionales y gestioné el ciclo de vida de defectos.',
    ],
    techStack: ['Pruebas funcionales'],
  },
];

export const educationItems = [
  {
    title: 'Ingeniería de Sistemas',
    date: 'Junio 2017',
    institution: 'Universidad Nacional Abierta y a Distancia (UNAD)',
  },
  {
    title: 'Diplomado de Profundización para Grado en Cisco',
    date: 'Junio 2017',
    institution: 'Universidad Nacional Abierta y a Distancia (UNAD)',
  },
  {
    title: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información',
    date: 'Octubre 2012',
    institution: 'Servicio Nacional de Aprendizaje (SENA)',
  },
];

export const languages = [
  {
    name: 'Español',
    level: 'Nativo',
  },
  {
    name: 'Inglés',
    level:
      'Lectura técnica de documentación y código (aprox. B1); oral y escrito en desarrollo activo (aprox. A2)',
  },
];

import { ExperienceItem, CompetencyGroup, PerformanceMetric } from '../types';
import profileAvatar from '../assets/images/IMG_1958.PNG';

export const personalInfo = {
  fullName: 'Eimer Antonio Sánchez Carreño',
  displayName: 'Eimer Antonio Sánchez',
  role: 'Senior QA Engineer · Performance & Test Automation Specialist',
  tagline: 'Senior QA Engineer · Performance & Test Automation Specialist',
  bio: 'Senior QA Engineer & Performance Specialist con más de 7 años de experiencia optimizando el ciclo de vida del software en entornos distribuidos y microservicios. Especialista en diseñar arquitecturas de pruebas automatizadas (Playwright) y de rendimiento (JMeter, K6, Gatling), logrando reducir tiempos de ejecución hasta en un 30% y fortalecer la resiliencia de plataformas de alto tráfico. Experto en monitorear la salud y el rendimiento de servicios mediante herramientas de observabilidad (Datadog, Sentry, Grafana), detectando cuellos de botella antes de producción y alineando la estrategia de calidad con los objetivos del negocio.',
  location: 'Madrid, Cundinamarca, Colombia',
  phone: '+57 3175769060',
  email: 'eimer.sanchez@outlook.com',
  github: '',
  linkedin: 'https://www.linkedin.com/in/eimer-sánchez-2757a5144',
  availability: 'Disponible para consultoría y proyectos de alta complejidad técnica',
  avatarUrl: profileAvatar,
};

export const statsMetrics: PerformanceMetric[] = [
  {
    title: '7+ Años',
    value: '7+',
    label: 'Experiencia Profesional',
    description:
      'Optimización del ciclo de vida del software en entornos distribuidos y microservicios.',
  },
  {
    title: '30% Mejora',
    value: '30%',
    label: 'Reducción de Tiempos',
    description:
      'Reducción de tiempos de ejecución en scripts y ciclos de pruebas de rendimiento.',
  },
  {
    title: 'Microservicios',
    value: 'Expert',
    label: 'Arquitectura Distribuida',
    description:
      'Pruebas de carga, estrés, volumen y escalabilidad en aplicaciones basadas en microservicios.',
  },
  {
    title: 'Observabilidad',
    value: 'APM',
    label: 'Monitoreo Proactivo',
    description:
      'Detección temprana de incidentes con Datadog, Sentry, Grafana, X-Ray y CloudWatch.',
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
      { name: 'SiteSpeed.io', description: 'Análisis de rendimiento web y métricas front-end.' },
      { name: 'WapPro', description: 'Herramienta de pruebas de rendimiento.' },
    ],
  },
  {
    category: 'Automatización y QA',
    description: 'Frameworks de automatización, validación funcional y enfoques BDD.',
    skills: [
      { name: 'Playwright', description: 'Frameworks de automatización E2E con JavaScript.' },
      { name: 'Selenium', description: 'Automatización de pruebas funcionales.' },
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
    description: 'Integración de calidad en pipelines de entrega continua.',
    skills: [
      { name: 'Docker', description: 'Contenerización de entornos y herramientas de prueba.' },
      { name: 'Git', description: 'Control de versiones y colaboración en equipos ágiles.' },
      { name: 'CI/CD', description: 'Integración continua y entrega continua de suites de prueba.' },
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
      { name: 'JavaScript', description: 'Automatización con Playwright y scripts de prueba.' },
      { name: 'Ruby', description: 'Frameworks de automatización estandarizados.' },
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
    company: 'Inetum',
    role: 'Senior QA Engineer',
    summary:
      'Diseño de estrategias de pruebas funcionales y frameworks de automatización, con monitoreo de salud de servicios en entornos CI/CD.',
    keyAchievements: [
      'Diseñé y ejecuté estrategias de pruebas funcionales alineadas con criterios de aceptación y procesos de negocio, incrementando la cobertura de validación antes de cada liberación.',
      'Lideré el diseño de un framework de automatización con Playwright y JavaScript, ampliando significativamente la cobertura de pruebas y reduciendo la incidencia de falsos positivos en el pipeline de CI/CD.',
      'Construí y mantuve frameworks de automatización en Ruby, estandarizando los procesos de pruebas automatizadas y reduciendo el esfuerzo manual del equipo.',
      'Colaboré con equipos multidisciplinarios bajo metodologías ágiles (Scrum), facilitando la entrega continua de valor y la integración en entornos CI/CD.',
      'Fortalecí la estrategia de calidad del proyecto monitoreando el rendimiento y la salud de los servicios con Datadog, Sentry y Rapid7, acelerando la detección temprana de incidentes.',
    ],
    techStack: ['Playwright', 'JavaScript', 'Ruby', 'Datadog', 'Sentry', 'Rapid7', 'Scrum', 'CI/CD'],
    impactMetric: 'Cobertura ampliada en CI/CD con Playwright',
  },
  {
    id: 'simetrik',
    period: 'Oct 2024 – Oct 2025',
    company: 'Simetrik',
    role: 'QA Engineer',
    summary:
      'Análisis de requerimientos, pruebas manuales/automatizadas y seguimiento de defectos para flujos críticos del producto.',
    keyAchievements: [
      'Analicé requerimientos funcionales y definí estrategias de prueba alineadas con los objetivos del negocio.',
      'Diseñé, ejecuté y documenté casos de prueba manuales y automatizados para validar flujos críticos del producto, reduciendo el riesgo de defectos en producción.',
      'Desarrollé y mantuve scripts de automatización para pruebas funcionales y de regresión utilizando frameworks BDD, agilizando los ciclos de validación del equipo.',
      'Optimicé el ciclo de vida de los defectos mediante seguimiento estructurado en Jira, mejorando la trazabilidad y acelerando el tiempo de resolución de bugs críticos.',
    ],
    techStack: ['BDD', 'Jira', 'Automatización funcional', 'Regresión'],
    impactMetric: 'Menor riesgo de defectos en producción',
  },
  {
    id: 'klym',
    period: 'Sep 2021 – Jul 2024',
    company: 'Klym',
    role: 'QA Performance Engineer',
    summary:
      'Pruebas de carga, estrés, volumen y escalabilidad en microservicios, con análisis de métricas e informes ejecutivos.',
    keyAchievements: [
      'Diseñé y ejecuté pruebas de carga, estrés, volumen y escalabilidad utilizando JMeter, Gatling, Locust y k6 para validar aplicaciones basadas en microservicios.',
      'Analicé métricas de infraestructura y rendimiento (CPU, memoria, latencia y throughput), identificando cuellos de botella que permitieron optimizar la capacidad de procesamiento del sistema.',
      'Optimicé scripts de pruebas de rendimiento reduciendo los tiempos de ejecución aproximadamente un 30%, acelerando los ciclos de validación.',
      'Elaboré reportes ejecutivos con análisis de resultados y recomendaciones técnicas que facilitaron la toma de decisiones para los equipos de desarrollo.',
      'Trabajé junto con equipos Backend y DevOps optimizando servicios desarrollados en Python (FastAPI), contribuyendo a mejorar la estabilidad y escalabilidad de la plataforma.',
      'Monitoreé el rendimiento y la disponibilidad de servicios críticos mediante Grafana y X-Ray, identificando cuellos de botella en tiempo real y mejorando la trazabilidad de incidentes.',
    ],
    techStack: ['JMeter', 'Gatling', 'Locust', 'k6', 'Grafana', 'X-Ray', 'Python', 'FastAPI'],
    impactMetric: '≈30% reducción en tiempos de ejecución',
  },
  {
    id: 'choucair',
    period: 'Feb 2019 – Ago 2021',
    company: 'Choucair Testing',
    role: 'Analista de Pruebas Performance',
    summary:
      'Pruebas de rendimiento orientadas a capacidad y escalabilidad de aplicaciones empresariales de alta demanda.',
    keyAchievements: [
      'Diseñé y ejecuté pruebas de rendimiento orientadas a validar la capacidad y escalabilidad de aplicaciones empresariales de alta demanda.',
      'Analicé indicadores de rendimiento e infraestructura para identificar oportunidades de optimización y reducir riesgos antes de la salida a producción.',
      'Elaboré reportes técnicos con hallazgos y recomendaciones que facilitaron la toma de decisiones sobre capacidad y rendimiento.',
      'Participé en iniciativas de mejora continua para optimizar tiempos de respuesta y fortalecer la estabilidad de los sistemas evaluados.',
    ],
    techStack: ['Pruebas de rendimiento', 'Análisis de capacidad', 'Reportes técnicos'],
    impactMetric: 'Menor riesgo pre-producción',
  },
  {
    id: 'sanamedic',
    period: 'May 2017 – May 2018',
    company: 'Sanamedic IPS',
    role: 'Ingeniero de Sistemas',
    summary:
      'Administración de infraestructura tecnológica, bases de datos, redes y respaldos para continuidad operativa.',
    keyAchievements: [
      'Administré la infraestructura tecnológica asegurando alta disponibilidad y continuidad operativa de los servicios de información.',
      'Gestioné bases de datos, redes y respaldos, fortaleciendo la confiabilidad y seguridad de la información institucional.',
      'Implementé mejoras preventivas en la infraestructura tecnológica para reducir incidentes operativos y mejorar la estabilidad de los servicios.',
    ],
    techStack: ['Infraestructura', 'Bases de datos', 'Redes', 'Respaldos'],
    impactMetric: 'Mayor disponibilidad operativa',
  },
  {
    id: 'elictel',
    period: 'Mar 2016 – Mar 2017',
    company: 'Elictel Ingeniería S.A.S.',
    role: 'Functional Testing Analyst',
    summary:
      'Diseño y ejecución de casos de prueba funcionales y gestión del ciclo de vida de defectos.',
    keyAchievements: [
      'Diseñé y ejecuté casos de prueba funcionales basados en requerimientos de negocio para validar la calidad de nuevas funcionalidades.',
      'Registré, documenté y gestioné defectos durante todo su ciclo de vida, asegurando trazabilidad y resolución efectiva.',
      'Colaboré estrechamente con desarrolladores y analistas funcionales para prevenir defectos desde etapas tempranas del ciclo de desarrollo.',
    ],
    techStack: ['Pruebas funcionales', 'Gestión de defectos', 'Requerimientos'],
    impactMetric: 'Trazabilidad completa de defectos',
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
      'Competencia técnica de lectura — enfocado en documentación técnica y código; comprensión oral y escrita en desarrollo activo',
  },
];

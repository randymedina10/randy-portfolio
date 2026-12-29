export const github = 'https://github.com/randymedina10/';
export const linkedin = 'https://www.linkedin.com/in/randymedinaa5';

export const navItems = [
  ['Áreas de enfoque', 'areas'],
  ['Proyectos', 'proyectos'],
  ['Trayectoria laboral', 'trayectoria'],
  ['Formación académica', 'formacion'],
  ['Contribuciones', 'contribuciones'],
  ['Contacto', 'contacto'],
] as const;

export const processSteps = [
  ['01', 'PREGUNTAR', 'DEFINIR · ENTENDER'],
  ['02', 'MEDIR', 'DISEÑAR · RECOLECTAR'],
  ['03', 'ANALIZAR', 'MODELAR · INTERPRETAR'],
  ['04', 'COMUNICAR', 'EXPLICAR · DECIDIR'],
] as const;

export const projects = [
  {
    tag: 'BUSINESS INTELLIGENCE',
    tool: 'POWER BI',
    title: 'Las personas detrás de la rotación',
    desc: '¿En qué departamento es más probable una baja? Comparación de tasas entre 1,464 empleados.',
    slug: 'rotacion',
    image: 'power-bi.png',
    alt: 'Dashboard de rotación: 1,464 empleados, 235 bajas y tasa de 16.1 %. Administración suma 87 bajas y Ventas 52; Operaciones es el departamento más grande, con 538 empleados.',
    repo: 'analisis-rrhh-power-bi',
    type: 'Business Intelligence',
    status: 'Caso de portafolio',
    metrics: [
      '1,464 empleados',
      '16.1 % de rotación',
      'Ventas: 24.6 % de bajas',
    ],
    problem:
      'Entender qué perfiles, departamentos y condiciones aparecen con mayor frecuencia en la rotación.',
    data: 'CSV de recursos humanos de una empresa farmacéutica en India: 1,480 filas y 1,464 empleados distintos.',
    method:
      'Una fila por empleado en Power Query (se retiran 16 filas repetidas), tasa de bajas en DAX y un dashboard que se filtra por departamento y edad.',
    finding:
      'Administración acumula más bajas (87 de 235), pero Ventas tiene la tasa más alta: 24.6 % (52 de 211) frente a 20.8 % (87 de 419).',
    deliverable:
      'Dashboard interactivo en Power BI y un script que reproduce las cifras desde el CSV.',
    limitation:
      'Las diferencias son descriptivas y no demuestran causalidad. En 7 empleados repetidos el rango salarial difiere entre filas, lo que puede variar ligeramente esos recuentos.',
    technologies: 'Power BI · Power Query · DAX',
  },
  {
    tag: 'ANÁLISIS DE NEGOCIO',
    tool: 'EXCEL',
    title: 'Ventas que cuentan una historia',
    desc: 'Ventas, ganancias, clientes y territorio reunidos en un dashboard para explorar el desempeño del negocio.',
    slug: 'ventas-excel',
    image: 'excel.png',
    alt: 'Dashboard de ventas: $1,928,888 vendidos y $247,961 de ganancia, con ventas por categoría, mes y estado, ganancia por año y los cinco clientes principales.',
    repo: 'dashboard-ventas-excel',
    type: 'Business Intelligence',
    status: 'Caso de portafolio',
    metrics: [
      '$1,928,888 en ventas',
      '$247,961 de ganancia',
      'Teléfonos: $279,464',
    ],
    problem:
      'Reunir en una sola lectura el desempeño mensual, territorial y por cliente del negocio.',
    data: '8,314 registros de venta de 2021 a 2024, con ganancia, cliente, categoría y estado.',
    method:
      'Tablas dinámicas, gráficos vinculados y segmentadores para navegar los resultados.',
    finding:
      'Teléfonos es la categoría con mayor venta acumulada, con $279,464; diciembre registra el mayor total mensual, con aproximadamente $241 mil.',
    deliverable:
      'Dashboard interactivo en Excel con ventas y ganancias, comparación anual, ranking de clientes y distribución territorial.',
    limitation:
      'Los resultados describen los registros incluidos en el libro y cambian con los filtros; no estiman causalidad ni ventas futuras.',
    technologies: 'Excel · Tablas dinámicas · Segmentadores',
  },
  {
    tag: 'REGRESIÓN ESTADÍSTICA',
    tool: 'R',
    title: 'El peso de una buena explicación',
    desc: '¿Cómo se relacionan el peso y la potencia con el consumo de combustible? Regresión múltiple con mtcars.',
    slug: 'regresion-r',
    image: 'regression.png',
    alt: 'Gráfico de dispersión de 32 automóviles: a mayor peso, menor rendimiento en millas por galón, con la recta de ajuste descendente.',
    repo: 'regresion-estadistica-r',
    type: 'Estadística',
    status: 'Proyecto reproducible',
    metrics: ['32 automóviles', 'Error: 2.78 mpg', 'Referencia: 6.12 mpg'],
    problem:
      'Estimar cómo se relacionan el peso y la potencia con el consumo de combustible.',
    data: '32 automóviles del conjunto histórico mtcars.',
    method:
      'Modelo OLS, intervalos de confianza al 95 %, análisis de residuos e identificación de observaciones influyentes.',
    finding:
      'El modelo obtiene R² ajustado de 0.815 y RMSE leave-one-out de 2.78 mpg, frente a 6.12 mpg para la referencia basada en la media.',
    deliverable:
      'Análisis reproducible con coeficientes, intervalos al 95 %, predicciones, validación y diagnósticos de residuos e influencia.',
    limitation:
      'La muestra es pequeña, histórica y no aleatoria. Las asociaciones no son causales ni deben extrapolarse a vehículos actuales.',
    technologies: 'R · Regresión múltiple · Validación leave-one-out',
  },
  {
    tag: 'MODELOS PREDICTIVOS',
    tool: 'PYTHON',
    title: 'De la química a la predicción',
    desc: 'Comparación de modelos para identificar tres cultivares de vino a partir de sus mediciones químicas.',
    slug: 'clasificacion-python',
    image: 'prediction.png',
    alt: 'Matriz de confusión de la prueba: 15, 18 y 12 muestras de los cultivares 1, 2 y 3, todas en la diagonal, sin errores.',
    repo: 'modelos-predictivos-python',
    type: 'Data Analytics',
    status: 'Proyecto reproducible',
    metrics: [
      '178 muestras',
      'F1 macro 0.985 en validación cruzada',
      '45 de 45 en prueba',
    ],
    problem:
      'Clasificar tres cultivares de vino mediante sus mediciones químicas.',
    data: '178 muestras y 13 variables del conjunto Wine de UCI; 133 para entrenamiento y 45 para prueba.',
    method:
      'Comparación de baseline, regresión logística y random forest con validación cruzada estratificada de cinco particiones.',
    finding:
      'Random forest fue el modelo seleccionado: F1 macro medio de 0.985 en validación cruzada y 45 de 45 muestras de prueba bien clasificadas.',
    deliverable:
      'Pipeline reproducible con separación estratificada, comparación de tres modelos, predicciones auditables y matriz de confusión.',
    limitation:
      'Wine es un conjunto pequeño y relativamente separable. Una sola partición de prueba no demuestra rendimiento industrial.',
    technologies: 'Python · scikit-learn · Clasificación',
  },
  {
    tag: 'BASES DE DATOS',
    tool: 'SQL SERVER',
    title: 'Una base sólida para cada venta',
    desc: 'Base relacional con datos de prueba para consultar ventas por vendedor, inventario por sucursal y compras.',
    slug: 'ventas-sql',
    image: null,
    alt: '',
    repo: 'sistema-ventas-sql',
    type: 'Data Systems',
    status: 'Proyecto de práctica',
    metrics: ['12 tablas', '12 relaciones', '9 consultas'],
    problem:
      'Organizar ventas, inventario, pagos y proveedores sin perder relaciones entre entidades.',
    data: 'Datos de prueba documentados para clientes, productos, sucursales, compras y transacciones.',
    method:
      'Diseño relacional con claves foráneas y consultas de exploración, uniones y agregaciones.',
    finding:
      'Las consultas integran inventario por sucursal, ventas por vendedor, unidades por producto, compras y métodos de pago.',
    deliverable:
      'Script SQL Server con 12 tablas, 12 claves foráneas, datos de prueba y 9 consultas: dos listados y siete con JOIN o agregaciones.',
    limitation:
      'Es un esquema educativo con datos ficticios. No incluye seguridad, procedimientos de despliegue ni controles propios de producción.',
    technologies: 'SQL Server · Modelo relacional · Consultas SQL',
    diagram: true,
  },
] as const;

export const areas = [
  [
    'Estadística',
    'Inferencia, indicadores y metodología para formular preguntas y analizar resultados.',
    '01',
  ],
  [
    'Data Analytics',
    'Exploración y análisis con Python, R y SQL. Del dato al hallazgo.',
    '02',
  ],
  [
    'Data Systems',
    'Bases de datos relacionales y consultas SQL para organizar e integrar información.',
    '03',
  ],
  [
    'Business Intelligence',
    'Power BI, Excel y reportes que hacen la información más fácil de usar.',
    '04',
  ],
] as const;

export const capabilities = [
  [
    'Diseño estadístico',
    'Metodología · indicadores · documentación técnica · limpieza de datos',
  ],
  ['Análisis y modelado', 'Python · R · regresión · integración de datos'],
  ['Gestión de datos', 'SQL · bases relacionales · control de calidad'],
  [
    'Comunicación de resultados',
    'Power BI · visualización · reportes · documentación',
  ],
] as const;

export const cvFile = '/cv/CV-Randy-Medina.pdf';

export const courses: {
  name: string;
  source: string;
  date: string;
  hours?: string;
  file: string;
  verify?: string;
}[] = [
  {
    name: 'Aplicación del Código Nacional de Buenas Prácticas para las Estadísticas Oficiales',
    source: 'Escuela Nacional de Estadística · ONE',
    file: 'codigo-buenas-practicas-one.pdf',
    date: 'DIC 2026',
  },
  {
    name: 'Estadística, programación y análisis de datos con R',
    source: 'Udemy',
    file: 'r-estadistica-udemy.pdf',
    date: 'DIC 2026',
    hours: '9.5 H',
    verify: 'https://ude.my/UC-786f499c-2a0b-4ef7-86d5-be4eacfa2236',
  },
  {
    name: 'Diplomado en Arquitectura de Datos y Estadísticas para la Gestión Pública',
    source: 'Escuela Nacional de Estadística · ONE',
    file: 'arquitectura-de-datos-one.pdf',
    date: 'NOV 2026',
    hours: '66 H',
  },
  {
    name: 'Análisis en Microsoft Excel: Power Pivot, DAX y Power Query',
    source: 'Udemy',
    file: 'excel-power-pivot-dax-udemy.pdf',
    date: 'SEP 2026',
    hours: '28 H',
    verify: 'https://ude.my/UC-7535354c-c4a6-4a61-bb97-b0854228c423',
  },
  {
    name: 'Building Hands-on Skills in Deterministic and Probabilistic Record Linkage',
    source: 'División de Estadística de las Naciones Unidas · Data For Now',
    file: 'record-linkage-onu.pdf',
    date: 'AGO 2026',
    hours: '27 H',
  },
  {
    name: 'Power BI Introducción',
    source: 'Universidad Domínico Americano (UNICDA)',
    file: 'power-bi-unicda.pdf',
    date: 'MAR 2026',
    hours: '20 H',
  },
  {
    name: 'Ciencia de Datos para la Explotación de Datos',
    source: 'Escuela Nacional de Estadística · ONE',
    file: 'ciencia-de-datos-one.pdf',
    date: 'MAR 2026',
  },
  {
    name: 'Introducción a la Base de Datos',
    source: 'Instituto Tecnológico de Las Américas (ITLA)',
    file: 'base-de-datos-itla.pdf',
    date: 'JUN 2024',
    hours: '20 H',
  },
];

// Solo trabajos ya publicados oficialmente.
export const contributions = [
  {
    type: 'Plan nacional',
    year: '2026',
    credit: 'Apoyo técnico',
    title: 'Plan Estadístico Nacional 2025-2028',
    desc: 'Instrumento que orienta la producción, la coordinación y la calidad de las estadísticas oficiales del país.',
    url: 'https://www.one.gob.do/publicaciones/2026/plan-estadistico-nacional-2025-2028/',
  },
  {
    type: 'Diagnóstico e informe',
    year: '2026',
    credit: 'Equipo técnico',
    title:
      'Aprovechamiento estadístico de los registros administrativos sobre migración',
    desc: 'Diagnóstico del uso estadístico de los registros administrativos sobre migración en instituciones priorizadas.',
    url: 'https://www.one.gob.do/publicaciones/2026/diagnostico-e-informe-de-aprovechamiento-estadistico-de-los-registros-administrativos-sobre-migracion-de-instituciones-priorizadas/',
  },
] as const;

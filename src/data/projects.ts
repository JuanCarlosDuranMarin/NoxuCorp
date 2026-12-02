export type ProjectCategory = 'movil' | 'escritorio';

export interface ProjectScreenModule {
  id: string;
  tabLabel: string;
  screenTitle: string;
  screenSubtitle: string;
  videoSrc?: string;
  moduleDescription?: string;
  highlights: { label: string; value: string; detail: string }[];
}

export interface ProjectStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectGuideSection {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  steps: ProjectStep[];
}

export interface ProjectTechnicalHighlight {
  title: string;
  description: string;
}

export interface SoftwareProject {
  id: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  version: string;
  platforms: string;
  shortDescription: string;
  fullDescription: string;
  purposeNote: string;
  logoVariant: 'control' | 'boveda' | 'caja' | 'flujo';
  accentTheme?: 'purple';
  iconImage?: string;
  previewImage: string;
  screenModules: ProjectScreenModule[];
  howItWorks: ProjectStep[];
  detailedGuide?: ProjectGuideSection[];
  technicalHighlights?: ProjectTechnicalHighlight[];
}

const RAW_PROJECTS: SoftwareProject[] = [
  {
    id: 'control-de-gastos',
    name: 'Control de Gastos',
    accentTheme: 'purple',
    category: 'movil',
    categoryLabel: 'Aplicación Móvil',
    version: 'Última edición APK 1.0',
    platforms: 'Android (APK)',
    shortDescription:
      'Es una aplicación de gestión financiera personal avanzada, intuitiva y optimizada para el uso diario. Permite a los usuarios tener un control absoluto sobre sus ingresos, presupuestos mensuales, gastos semanales, compras directas, listas interactivas y registros de actividad diarios (como turnos o trabajo en UBER), ofreciendo una vista clara del dinero disponible en tiempo real.',
    fullDescription:
      'Control de Gastos es una aplicación de gestión financiera personal avanzada, intuitiva y optimizada para el uso diario. Permite a los usuarios tener un control absoluto sobre sus ingresos, presupuestos mensuales, gastos semanales, compras directas, listas interactivas y registros de actividad diarios (como turnos o trabajo en UBER), ofreciendo una vista clara del dinero disponible en tiempo real.',
    purposeNote:
      'Nuestro enfoque con este proyecto es mejorar el hábito de administrar y gastar tus finanzas personales mediante un vistazo mucho más claro y detallado de cada gasto que has hecho. Puede usarse tanto para estudiantes que organizan su mesada o presupuesto universitario como para cualquier persona que quiera llevar un orden más detallado, práctico y transparente de sus finanzas diarias.',
    logoVariant: 'control',
    iconImage: '/assets/aistudio/Icono_4074a587.png',
    previewImage: '/assets/aistudio/Icono_4074a587.png',
    screenModules: [
      {
        id: 'inicio-saldo',
        tabLabel: 'Inicio · Saldo Mensual',
        screenTitle: 'Pantalla de Inicio (Dashboard)',
        screenSubtitle: 'Así se empieza a usar la APK día a día',
        videoSrc: '/assets/videos/saldo_mensual.mp4',
        moduleDescription:
          'Vista inicial de la aplicación: aquí configuras tu sueldo o presupuesto mensual, ves de inmediato el total gastado y el dinero restante disponible en tiempo real. Despliega "MÁS INFORMACIÓN" para ver el desglose completo, accede a los 4 módulos principales desde la cuadrícula 2x2 o abre el menú superior (...) para entrar a Análisis y UBER.',
        highlights: [
          {
            label: 'Sueldo y Gasto Total',
            value: 'Tiempo real',
            detail: 'Saldo restante actualizado al instante',
          },
          {
            label: 'Más Información',
            value: '5 totales',
            detail: 'Semanales, Productos, Listas, Compensaciones y Restante',
          },
          {
            label: 'Cuadrícula 2x2 + Menú (...)',
            value: 'Acceso directo',
            detail: 'Módulos diarios, Análisis, UBER y Ayuda (?)',
          },
        ],
      },
      {
        id: 'gastos-semanales',
        tabLabel: 'Gastos Semanales',
        screenTitle: 'Módulo de Gastos Semanales',
        screenSubtitle: 'Franjas horarias y control por semana',
        videoSrc: '/assets/videos/gastos_semanales.mp4',
        moduleDescription:
          'Crea semanas con un presupuesto asignado y registra cada compra cotidiana según la franja horaria del día (Mañana, Mediodía, Tarde o Noche). Permite sumar múltiples productos rápidamente, revisar cuánto saldo queda en la semana y editar o eliminar registros con confirmación.',
        highlights: [
          {
            label: 'Franjas horarias',
            value: '4 momentos',
            detail: 'Mañana, Mediodía, Tarde y Noche',
          },
          {
            label: 'Adición rápida',
            value: 'Múltiple',
            detail: 'Agrega varios productos en un mismo ingreso',
          },
          {
            label: 'Saldo semanal',
            value: 'Restante vivo',
            detail: 'Edición y eliminación con confirmación segura',
          },
        ],
      },
      {
        id: 'gastos-productos',
        tabLabel: 'Gastos de Productos',
        screenTitle: 'Módulo de Gastos de Productos',
        screenSubtitle: 'Bloques con tope y compras sueltas',
        videoSrc: '/assets/videos/gastos_de_productos.mp4',
        moduleDescription:
          'Organiza tus compras por bloques con un tope presupuestario definido (por ejemplo, Supermercado o Ferretería) para no pasarte del límite. Si necesitas anotar una compra puntual fuera de bloque, utiliza el botón flotante de Productos Generales / Sueltos de forma flexible.',
        highlights: [
          {
            label: 'Bloques de compra',
            value: 'Con tope',
            detail: 'Supermercado, Ferretería y categorías propias',
          },
          {
            label: 'Productos Sueltos',
            value: 'Opción flotante',
            detail: 'Compras individuales rápidas sin tope estricto',
          },
          {
            label: 'Cálculo global',
            value: 'Sincronizado',
            detail: 'Suma directa al total de productos del mes',
          },
        ],
      },
      {
        id: 'compensaciones',
        tabLabel: 'Compensaciones',
        screenTitle: 'Compensaciones o Devoluciones',
        screenSubtitle: 'Ingresos extra y reembolsos al instante',
        videoSrc: '/assets/videos/compensacion.mp4',
        moduleDescription:
          'Registra ingresos adicionales fuera de tu sueldo base, bonos, pagos recibidos o devoluciones de compras. Cada monto registrado suma directamente a tu restante mensual global para mantener tus cuentas 100% precisas.',
        highlights: [
          {
            label: 'Ingresos extra',
            value: 'Suma directa',
            detail: 'Bonos, devoluciones o reembolsos cotidianos',
          },
          {
            label: 'Balance real',
            value: '100% preciso',
            detail: 'Recalcula automáticamente tu dinero disponible',
          },
          {
            label: 'Historial claro',
            value: 'Por fecha',
            detail: 'Detalle de cada devolución recibida en el mes',
          },
        ],
      },
      {
        id: 'listas-productos',
        tabLabel: 'Listas de Productos',
        screenTitle: 'Módulo de Listas de Productos',
        screenSubtitle: 'Checklists reutilizables y tickets de compra',
        videoSrc: '/assets/videos/lista_de_productos.mp4',
        moduleDescription:
          'Prepara listas interactivas de compras antes de salir de casa. Marca cada producto como comprado con tickets en tiempo real para que su valor se descuente de tu presupuesto, y utiliza la función "Reiniciar lista" para volver a usar la misma lista el próximo mes.',
        highlights: [
          {
            label: 'Checklists con Tickets',
            value: 'Interactivas',
            detail: 'Marca productos comprados en el momento',
          },
          {
            label: 'Total automático',
            value: 'Al presupuesto',
            detail: 'Los ítems marcados impactan tu saldo mensual',
          },
          {
            label: 'Reiniciar lista',
            value: 'Reutilizable',
            detail: 'Conserva tus ítems frecuentes mes a mes',
          },
        ],
      },
      {
        id: 'analisis-estadisticas',
        tabLabel: 'Análisis y Estadísticas',
        screenTitle: 'Módulo de Análisis y Estadísticas',
        screenSubtitle: 'Visualiza hábitos y distribución de gastos',
        videoSrc: '/assets/videos/analisis_estadisticas.mp4',
        moduleDescription:
          'Accesible desde el menú superior (...), convierte tus registros diarios en gráficos y porcentajes fáciles de entender. Identifica qué categoría consume mayor parte de tu ingreso y mejora tus hábitos financieros con datos reales.',
        highlights: [
          {
            label: 'Distribución visual',
            value: 'Por módulo',
            detail: 'Comparativa clara de semanas, productos y listas',
          },
          {
            label: 'Hábitos de gasto',
            value: 'Porcentajes',
            detail: 'Detecta fugas de dinero y oportunidades de ahorro',
          },
          {
            label: 'Lectura rápida',
            value: 'Sin enredos',
            detail: 'Resumen comprensible para estudiantes y familias',
          },
        ],
      },
      {
        id: 'calendario-uber',
        tabLabel: 'Calendario UBER',
        screenTitle: 'Módulo de Calendario UBER',
        screenSubtitle: 'Control visual de turnos, días y ganancias',
        videoSrc: '/assets/videos/calendario_uber.mp4',
        moduleDescription:
          'Diseñado para registrar jornadas de conducción o turnos diarios de trabajo en un calendario codificado por colores. Anota lo trabajado cada día y distingue al instante días activos, jornadas libres o fechas seleccionadas.',
        highlights: [
          {
            label: 'Código de colores',
            value: 'Visual',
            detail: 'Distinción inmediata de días trabajados y libres',
          },
          {
            label: 'Registro diario',
            value: 'Turnos UBER',
            detail: 'Anota actividad, ingresos o notas por fecha',
          },
          {
            label: 'Consulta rápida',
            value: 'Mes completo',
            detail: 'Revisa tu constancia laboral en una sola pantalla',
          },
        ],
      },
    ],
    howItWorks: [
      {
        step: '01.',
        title: 'Define tu sueldo mensual en el Inicio',
        description:
          'Al abrir Control de Gastos ingresas tu monto mensual disponible y ves de inmediato el dinero restante en tiempo real junto al botón "MÁS INFORMACIÓN".',
      },
      {
        step: '02.',
        title: 'Registra cada movimiento por módulo',
        description:
          'Usa la cuadrícula 2x2 para anotar gastos semanales por horario, bloques de productos con tope, listas con tickets o devoluciones e ingresos extra.',
      },
      {
        step: '03.',
        title: 'Analiza hábitos y turnos en el menú (...)',
        description:
          'Consulta Análisis para entender en qué gastas más, organiza tus jornadas en el Calendario UBER y abre Ayuda (?) cuando necesites orientación.',
      },
    ],
    detailedGuide: [
      {
        id: 'sec-a',
        code: 'A',
        title: 'Pantalla de Inicio (Dashboard)',
        subtitle: 'Tu centro de mando financiero: sueldo, restante en tiempo real y accesos 2x2',
        steps: [
          {
            step: '01.',
            title: 'Tarjeta de Sueldo y Gasto Total',
            description:
              'Muestra de forma destacada el sueldo mensual configurado, el total gastado acumulado en el mes y el dinero restante real.',
          },
          {
            step: '02.',
            title: 'Botón Desplegable "MÁS INFORMACIÓN"',
            description:
              'Al expandirse revela el desglose financiero completo: Gastos Semanales, Gastos de Productos, Gastos de Listas, Compensaciones o Ingresos Extra y Dinero Restante disponible.',
          },
          {
            step: '03.',
            title: 'Cuadrícula Interactiva 2x2',
            description:
              'Accesos directos visuales a los cuatro módulos diarios: 1. Gastos Semanales, 2. Gastos de Productos, 3. Compensaciones o Devoluciones y 4. Listas de Productos.',
          },
          {
            step: '04.',
            title: 'Menú Superior (...) y Ayuda integrada (?)',
            description:
              'Desde (...) accedes directamente a Análisis y Calendario UBER. Con el botón (?) abres guías explicativas de cada sección junto a los datos de contacto y autoría.',
          },
        ],
      },
      {
        id: 'sec-b',
        code: 'B',
        title: 'Módulo de Gastos Semanales',
        subtitle: 'Control diario clasificado por semana y franjas horarias',
        steps: [
          {
            step: '01.',
            title: 'Semanas con presupuesto asignado',
            description:
              'Crea cada semana del mes definiendo un monto máximo para visualizar en todo momento cuánto dinero te queda disponible dentro de esa semana.',
          },
          {
            step: '02.',
            title: 'Registro por franjas horarias del día',
            description:
              'Clasifica tus compras en Mañana, Mediodía, Tarde o Noche para identificar en qué momento del día realizas más gastos.',
          },
          {
            step: '03.',
            title: 'Adición múltiple y edición confirmada',
            description:
              'Agrega varios productos en una sola carga rápida y modifica o elimina cualquier registro con diálogo de confirmación para evitar errores.',
          },
        ],
      },
      {
        id: 'sec-c',
        code: 'C',
        title: 'Módulo de Gastos de Productos',
        subtitle: 'Bloques de compra con límite y compras rápidas sueltas',
        steps: [
          {
            step: '01.',
            title: 'Bloques con tope presupuestario',
            description:
              'Crea categorías dedicadas como Supermercado o Ferretería asignando un tope máximo para mantener controladas tus compras planificadas.',
          },
          {
            step: '02.',
            title: 'Productos Generales / Sueltos',
            description:
              'Utiliza la opción flotante para registrar compras individuales rápidas sin necesidad de crear un bloque previo, sumando directamente al total de productos.',
          },
        ],
      },
      {
        id: 'sec-d',
        code: 'D',
        title: 'Módulo de Compensaciones o Devoluciones',
        subtitle: 'Suma ingresos adicionales y reembolsos sin desordenar tus gastos',
        steps: [
          {
            step: '01.',
            title: 'Registro de dinero recuperado o extra',
            description:
              'Anota devoluciones de compras, reembolsos compartidos, bonos o pequeños ingresos extras recibidos durante el mes.',
          },
          {
            step: '02.',
            title: 'Actualización 100% precisa del restante',
            description:
              'Cada compensación se suma automáticamente a tu saldo mensual global disponible para reflejar tu dinero real sin alterar tu sueldo base.',
          },
        ],
      },
      {
        id: 'sec-e',
        code: 'E',
        title: 'Módulo de Listas de Productos',
        subtitle: 'Listas interactivas reutilizables con cálculo al instante',
        steps: [
          {
            step: '01.',
            title: 'Creación de listas y marcado con Tickets',
            description:
              'Arma listas de compras con precios estimados o reales y ve marcando cada producto con su ticket a medida que lo agregas al carro.',
          },
          {
            step: '02.',
            title: 'Integración directa al gasto mensual',
            description:
              'Solo los productos marcados como comprados se contabilizan en el gasto de listas dentro del resumen global del Inicio.',
          },
          {
            step: '03.',
            title: 'Botón "Reiniciar lista"',
            description:
              'Limpia los tickets completados con un toque para reutilizar tu lista habitual la semana o el mes siguiente sin volver a escribir todo.',
          },
        ],
      },
      {
        id: 'sec-f',
        code: 'F',
        title: 'Módulo de Análisis y Estadísticas',
        subtitle: 'Radiografía visual de tus finanzas para mejorar tus hábitos',
        steps: [
          {
            step: '01.',
            title: 'Gráficos comparativos por categoría',
            description:
              'Visualiza en barras y proporciones cuánto representa cada módulo (Semanales, Productos y Listas) frente a tu presupuesto total.',
          },
          {
            step: '02.',
            title: 'Lectura enfocada en mejores decisiones',
            description:
              'Pensado tanto para estudiantes como para trabajadores que desean detectar gastos hormiga y ajustar su presupuesto mes a mes.',
          },
        ],
      },
      {
        id: 'sec-g',
        code: 'G',
        title: 'Módulo de Calendario UBER',
        subtitle: 'Seguimiento diario de actividad, turnos y jornadas en calendario visual',
        steps: [
          {
            step: '01.',
            title: 'Vista mensual codificada por colores',
            description:
              'Distingue de un vistazo los días trabajados o con registro activo (Rosado), días seleccionados o descanso (Morado Oscuro) y días sin actividad (Gris).',
          },
          {
            step: '02.',
            title: 'Bitácora de turnos e ingresos diarios',
            description:
              'Toca cualquier fecha del calendario para anotar detalles de tu jornada en UBER o actividad diaria, manteniendo tu historial laboral ordenado.',
          },
        ],
      },
    ],
    technicalHighlights: [
      {
        title: 'Almacenamiento privado y sin internet',
        description:
          'Persistencia instantánea en formato JSON local (SharedPreferences). Tus finanzas nunca salen de tu teléfono ni dependen de cuentas o servidores externos.',
      },
      {
        title: 'Diseño oscuro morado 100% adaptable',
        description:
          'Interfaz pensada para uso diario cómodo a cualquier hora, optimizada para distintas resoluciones de pantalla en dispositivos Android.',
      },
      {
        title: 'Soporte directo con el autor',
        description:
          'Desarrollada por Juan Carlos Durán Marín (NOXUCORP, Arica). Incluye módulo de ayuda (?) dentro de la app y atención personalizada.',
      },
    ],
  },
];

export const PROJECTS_SORTED: SoftwareProject[] = [...RAW_PROJECTS].sort((a, b) =>
  a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })
);

export const MOBILE_PROJECTS_SORTED: SoftwareProject[] = PROJECTS_SORTED.filter(
  (p) => p.category === 'movil'
);

export const DESKTOP_PROJECTS_SORTED: SoftwareProject[] = PROJECTS_SORTED.filter(
  (p) => p.category === 'escritorio'
);

import type { IconKey } from "@/components/icons";

export type CategoryColor = "acid" | "blue" | "green" | "amber" | "purple" | "teal";

export interface RulePointGroup {
  intro?: string;
  points: string[];
}

export type SanctionLevel = "warn" | "mute" | "ban" | "perm" | "other";

export interface Sanction {
  infraction: string;
  penalty: string;
  level: SanctionLevel;
  /** Aclaración o ampliación de la sanción */
  detail?: string;
}

export interface RuleSectionData {
  number: string;
  slug: string;
  title: string;
  icon: IconKey;
  color: CategoryColor;
  intro?: string;
  groups: RulePointGroup[];
  outro?: string;
  /** Optional two-column layout: allowed vs forbidden */
  columns?: {
    allowedTitle: string;
    allowed: string[];
    forbiddenTitle: string;
    forbidden: string[];
    note?: string;
  };
  sanctions?: Sanction[];
}

export const rules: RuleSectionData[] = [
  {
    number: "01",
    slug: "respeto-y-convivencia",
    icon: 'users',
    color: 'blue',
    title: "Respeto y convivencia",
    intro:
      "Todos los jugadores deben mantener una conducta respetuosa dentro del servidor.",
    groups: [
      {
        intro: "Queda prohibido:",
        points: [
          "Insultar, acosar, amenazar o intimidar a otros jugadores.",
          "Discriminar por cualquier motivo (raza, nacionalidad, religión, orientación sexual, género, discapacidad, etc.).",
          "Generar conflictos de forma intencional, provocar discusiones o fomentar un ambiente tóxico.",
          "Hostigar de manera reiterada a un jugador, incluso si ocurre fuera del chat público.",
        ],
      },
    ],
    outro:
      "El staff podrá intervenir cuando una conducta afecte la convivencia del servidor.",
    sanctions: [
      {
        infraction: "Insultos y faltas de respeto",
        penalty: "Advertencia",
        level: "warn",
      },
      {
        infraction: "Provocaciones, discusiones y toxicidad",
        penalty: "Advertencia",
        level: "warn",
        detail: "Expresiones habituales como «gg ez» no son sancionables por sí solas.",
      },
      {
        infraction: "Acoso, intimidación y hostigamiento",
        penalty: "Mute 1 día",
        level: "mute",
        detail: "Si el acoso continúa mediante mensajes privados de Discord, se aplicará un baneo en lugar de un mute, con una duración según la gravedad del caso.",
      },
      {
        infraction: "Amenazas graves y expresiones discriminatorias",
        penalty: "Baneo 15 días",
        level: "ban",
        detail: "Cuando la gravedad lo justifique, podrá imponerse un baneo permanente desde la primera infracción.",
      },
    ],
  },
  {
    number: "02",
    slug: "anti-afk",
    icon: 'clock',
    color: 'teal',
    title: "Anti-AFK",
    intro:
      "No está permitido utilizar ningún método para simular actividad mientras el jugador se encuentra ausente.",
    groups: [
      {
        intro: "Esto incluye, entre otros:",
        points: [
          "Macros.",
          "Auto movimiento.",
          "Sistemas de redstone diseñados para evitar la detección de AFK.",
          "Mods o clientes que automaticen acciones.",
          "Objetos físicos o software que mantengan teclas o botones presionados.",
        ],
      },
    ],
    outro:
      "Permanecer conectado sin jugar está permitido únicamente si el jugador no utiliza ningún método para evitar ser detectado como AFK.",
    sanctions: [
      {
        infraction: "Sistemas anti-AFK",
        penalty: "Baneo 3 días",
        level: "ban",
      },
    ],
  },
  {
    number: "03",
    slug: "multicuentas",
    icon: 'copy',
    color: 'purple',
    title: "Multicuentas",
    intro:
      "Cada jugador podrá utilizar como máximo dos cuentas. Las multicuentas no podrán utilizarse simultáneamente, independientemente del dispositivo o conexión utilizada, salvo que ambas cuentas tengan rango LETAL o LETAL+.",
    groups: [
      {
        intro: "Está prohibido utilizar multicuentas para:",
        points: [
          "Evadir sanciones o restricciones.",
          "Obtener recompensas múltiples.",
          "Reclamar kits, recompensas diarias o beneficios repetidos.",
          "Farmear recursos.",
          "Manipular la economía.",
          "Votar varias veces.",
          "Participar varias veces en eventos.",
          "Transferir beneficios exclusivos entre cuentas.",
          "Obtener cualquier ventaja que un jugador con una sola cuenta no pueda conseguir.",
        ],
      },
    ],
    outro:
      "El uso de una segunda cuenta deberá tener un propósito legítimo y nunca podrá proporcionar una ventaja injusta.",
    sanctions: [
      {
        infraction: "Uso indebido de multicuentas",
        penalty: "Baneo 10 días",
        level: "ban",
      },
      {
        infraction: "Beneficios obtenidos con multicuentas",
        penalty: "Baneo 30 días",
        level: "ban",
      },
      {
        infraction: "Evasión de sanciones",
        penalty: "+15 días a la sanción original",
        level: "ban",
        detail: "Si la sanción original es permanente, seguirá siendo permanente.",
      },
    ],
  },
  {
    number: "04",
    slug: "macros-y-autoclick",
    icon: 'cursor',
    color: 'amber',
    title: "Macros y autoclick",
    intro:
      "Se prohíbe el uso de macros, autoclickers y cualquier software o hardware que automatice acciones del jugador.",
    groups: [
      {
        intro: "Esto incluye:",
        points: [
          "PvP.",
          "Minería.",
          "Farmeo.",
          "Construcción.",
          "Eventos.",
          "Minijuegos.",
          "Cualquier otra actividad del servidor.",
        ],
      },
    ],
    outro:
      "También se consideran ilegales los dispositivos físicos con funciones turbo o repetición automática.",
    sanctions: [
      {
        infraction: "Automatización de acciones",
        penalty: "Baneo 30 días",
        level: "ban",
      },
      {
        infraction: "Autoclickers y macros en PvP",
        penalty: "Baneo 30 días",
        level: "ban",
      },
    ],
  },
  {
    number: "05",
    slug: "conductas-de-pvp",
    icon: 'swords',
    color: 'acid',
    title: "Conductas de PvP",
    intro:
      "Quedan prohibidas las prácticas destinadas a obtener asesinatos mediante engaños o abuso de mecánicas.",
    groups: [
      {
        intro: "Entre ellas:",
        points: [
          "TPAKill.",
          "SpawnKill.",
          "TrapKill.",
          "Encerrar jugadores sin posibilidad razonable de escapar.",
          "Aprovechar errores del servidor durante un combate.",
        ],
      },
    ],
    outro: "El PvP deberá desarrollarse de forma justa.",
    sanctions: [
      {
        infraction: "TPAKill, TrapKill y SpawnKill",
        penalty: "Baneo 15 días",
        level: "ban",
        detail: "El infractor deberá devolver todos los objetos obtenidos. Negarse a devolverlos podrá aumentar la duración del baneo.",
      },
      {
        infraction: "Abuso de barreras durante el combate",
        penalty: "Baneo 3 días",
        level: "ban",
      },
    ],
  },
  {
    number: "06",
    slug: "estafas",
    icon: 'alert',
    color: 'amber',
    title: "Estafas",
    intro:
      "Está prohibido estafar a otros jugadores. Cuando se acredite una estafa con pruebas suficientes, el responsable deberá devolver los objetos o bienes obtenidos de forma fraudulenta.",
    groups: [
      {
        intro: "Esto se aplica a:",
        points: [
          "Intercambios manuales.",
          "Préstamos.",
          "Acuerdos entre jugadores.",
          "Promesas de pago.",
          "Ventas fraudulentas en la casa de subastas (/ah).",
        ],
      },
    ],
    outro: "Se recomienda utilizar los sistemas oficiales de comercio y guardar pruebas de cualquier acuerdo.",
    sanctions: [
      {
        infraction: "Estafas en intercambios y acuerdos",
        penalty: "Devolución o baneo",
        level: "ban",
        detail: "Si el responsable se niega a devolver lo obtenido, se le impondrá un baneo cuya duración dependerá del valor de los bienes y de la gravedad de la estafa.",
      },
      {
        infraction: "Estafas en la casa de subastas (/ah)",
        penalty: "Baneo 15 días",
        level: "ban",
      },
    ],
  },
  {
    number: "07",
    slug: "rmt",
    icon: 'coin',
    color: 'green',
    title: "RMT (Real Money Trading)",
    intro:
      "Queda totalmente prohibido anunciar, ofrecer, comprar o vender cualquier elemento del servidor a cambio de dinero real o equivalentes entre jugadores.",
    groups: [
      {
        intro: "Esto incluye:",
        points: [
          "Dinero.",
          "Rangos.",
          "Objetos.",
          "Cuentas.",
          "Servicios.",
          "Monedas virtuales externas.",
          "Criptomonedas.",
          "Gift Cards.",
        ],
      },
    ],
    outro:
      "La participación directa o indirecta en este tipo de transacciones será sancionada.",
    sanctions: [
      {
        infraction: "Comercio con dinero real (RMT)",
        penalty: "Baneo permanente",
        level: "perm",
        detail: "Excepción: se permiten los intercambios de artículos de la tienda oficial y las mejoras de rango a cambio de objetos o favores dentro del servidor, siempre que no exista un pago de dinero real entre jugadores.",
      },
    ],
  },
  {
    number: "08",
    slug: "mods-y-clientes-permitidos",
    icon: 'monitor',
    color: 'blue',
    title: "Mods y clientes permitidos",
    intro: "Se permiten únicamente modificaciones que no otorguen ventajas injustas.",
    groups: [],
    columns: {
      allowedTitle: "Permitidos",
      allowed: [
        "OptiFine.",
        "Sodium.",
        "Iris.",
        "Shaders.",
        "Minimapas sin radar de entidades.",
        "Litematica sin Easy Place ni funciones automáticas.",
      ],
      forbiddenTitle: "Prohibidos",
      forbidden: [
        "X-Ray.",
        "KillAura.",
        "TriggerBot.",
        "Reach.",
        "Velocity.",
        "NoFall.",
        "FreeCam con ventaja.",
        "AutoTotem.",
        "AutoArmor.",
        "Easy Place.",
        "AutoMine.",
        "Cualquier hack o cliente modificado.",
      ],
    },
    outro:
      "Si un mod automatiza acciones o proporciona información que normalmente el juego no ofrece, podrá considerarse ilegal aunque no aparezca expresamente en esta lista.",
    sanctions: [
      {
        infraction: "X-Ray y FreeCam con ventaja",
        penalty: "Baneo 30 días",
        level: "ban",
      },
      {
        infraction: "Hacks de combate (KillAura, Reach, Velocity, TriggerBot…)",
        penalty: "Baneo 60 días o permanente",
        level: "perm",
        detail: "Según la gravedad.",
      },
      {
        infraction: "Modificaciones automáticas (AutoTotem, AutoArmor, AutoMine, Easy Place…)",
        penalty: "Baneo 25 días",
        level: "ban",
      },
      {
        infraction: "Negativa a SS o detección de trampas",
        penalty: "Baneo 30 días o permanente",
        level: "perm",
        detail: "Según la gravedad.",
      },
    ],
  },
  {
    number: "09",
    slug: "exploits-bugs-y-duplicaciones",
    icon: 'bug',
    color: 'purple',
    title: "Exploits, bugs y duplicaciones",
    intro:
      "Está prohibido utilizar, compartir, enseñar o aprovechar cualquier error del servidor.",
    groups: [
      {
        intro: "Esto incluye:",
        points: [
          "Dupes.",
          "Glitches.",
          "Bugs.",
          "Vulnerabilidades.",
          "Métodos para duplicar objetos.",
          "Formas de obtener ventajas mediante errores.",
        ],
      },
    ],
    outro:
      "Todo bug deberá reportarse al staff tan pronto como sea posible. No reportar un bug mientras se obtiene beneficio de él también constituye una infracción.",
    sanctions: [
      {
        infraction: "Explotación deliberada de bugs y glitches",
        penalty: "Baneo 30 días",
        level: "ban",
        detail: "Ampliable según la gravedad.",
      },
      {
        infraction: "Duplicación de recursos, objetos o dinero (dupe)",
        penalty: "Baneo permanente",
        level: "perm",
      },
      {
        infraction: "Difusión de exploits",
        penalty: "Baneo permanente",
        level: "perm",
        detail: "En los casos graves.",
      },
    ],
  },
  {
    number: "10",
    slug: "publicidad-y-spam",
    icon: 'megaphone',
    color: 'teal',
    title: "Publicidad y spam",
    groups: [
      {
        intro: "Queda prohibido:",
        points: [
          "Publicitar otros servidores.",
          "Compartir IPs.",
          "Enviar enlaces no autorizados.",
          "Promocionar redes sociales con fines publicitarios.",
          "Hacer spam o flood.",
          "Repetir mensajes de forma excesiva.",
          "Saturar el chat con símbolos, mayúsculas o caracteres repetitivos.",
        ],
      },
    ],
    sanctions: [
      {
        infraction: "Spam, flood y abuso del chat",
        penalty: "Mute 1 día",
        level: "mute",
      },
      {
        infraction: "Autopromoción y enlaces no autorizados",
        penalty: "Baneo 7 días",
        level: "ban",
        detail: "Ampliable según el contenido y la gravedad del enlace.",
      },
      {
        infraction: "Publicidad de otros servidores",
        penalty: "Baneo 3 días",
        level: "ban",
        detail: "Podrá aplicarse un baneo permanente si se acredita que la finalidad principal es captar jugadores para otro servidor.",
      },
    ],
  },
  {
    number: "11",
    slug: "robos-y-grief",
    icon: 'hammer',
    color: 'acid',
    title: "Robos y grief",
    groups: [
      {
        intro: "No está permitido:",
        points: [
          "Robar pertenencias ajenas.",
          "Destruir construcciones.",
          "Modificar terrenos ajenos.",
          "Colocar bloques para perjudicar a otros jugadores.",
          "Utilizar mecánicas para provocar daños indirectos.",
        ],
      },
    ],
    outro: "Todo acceso a propiedades ajenas requiere autorización del propietario.",
    sanctions: [
      {
        infraction: "Robo de pertenencias",
        penalty: "Baneo 7 días",
        level: "ban",
        detail: "Ampliable según la cantidad y el valor de lo robado. Los objetos sustraídos deberán ser devueltos a su propietario.",
      },
      {
        infraction: "Destrucción de construcciones y terrenos ajenos",
        penalty: "Baneo 7 días",
        level: "ban",
        detail: "También es sancionable destruir intencionadamente los alrededores de una construcción protegida para perjudicar a su propietario.",
      },
      {
        infraction: "Grief masivo",
        penalty: "Baneo permanente",
        level: "perm",
        detail: "Se aplica exclusivamente a la destrucción deliberada y a gran escala que provoque daños especialmente graves.",
      },
    ],
  },
  {
    number: "12",
    slug: "eventos",
    icon: 'trophy',
    color: 'amber',
    title: "Eventos",
    intro: "Los eventos deberán jugarse de manera limpia.",
    groups: [
      {
        intro: "Está prohibido:",
        points: [
          "Participar con multicuentas.",
          "Utilizar hacks.",
          "Utilizar macros.",
          "Aprovechar bugs.",
          "Coludirse con otros jugadores para alterar resultados.",
          "Manipular el desarrollo del evento.",
        ],
      },
    ],
    outro:
      "El staff podrá descalificar participantes aunque el comportamiento no esté contemplado expresamente si afecta la integridad del evento.",
  },
  {
    number: "13",
    slug: "economia",
    icon: 'wallet',
    color: 'green',
    title: "Economía",
    intro: "Está prohibido manipular la economía del servidor.",
    groups: [
      {
        intro: "Esto incluye:",
        points: [
          "Uso de bugs.",
          "Uso de multicuentas.",
          "Automatización ilegal.",
          "Duplicación de objetos.",
          "Lavado de dinero entre cuentas.",
          "Inflar o alterar artificialmente los precios mediante prácticas abusivas.",
        ],
      },
    ],
    outro:
      "Cualquier acción destinada a perjudicar la estabilidad económica del servidor podrá ser sancionada.",
  },
  {
    number: "14",
    slug: "construcciones",
    icon: 'building',
    color: 'blue',
    title: "Construcciones",
    groups: [
      {
        intro: "No se permiten construcciones que:",
        points: [
          "Contengan contenido ofensivo.",
          "Tengan temática sexual.",
          "Promuevan odio o discriminación.",
          "Generen lag de forma intencional.",
          "Abusen de entidades, redstone o mecanismos que afecten el rendimiento del servidor.",
        ],
      },
    ],
    outro:
      "El staff podrá solicitar modificaciones o retirar construcciones que perjudiquen la estabilidad del servidor.",
    sanctions: [
      {
        infraction: "Construcciones ofensivas o inapropiadas",
        penalty: "Baneo 7 días",
        level: "ban",
        detail: "Podrá incrementarse según la gravedad del contenido, el tamaño o la cantidad de construcciones.",
      },
      {
        infraction: "Máquinas o granjas diseñadas para provocar lag",
        penalty: "Baneo 30 días",
        level: "ban",
        detail: "En los casos especialmente graves podrá aplicarse un baneo permanente por IP.",
      },
      {
        infraction: "Construcciones que provocan lag involuntariamente",
        penalty: "Advertencia",
        level: "warn",
        detail: "El propietario deberá corregir el problema tras recibir una indicación del staff.",
      },
    ],
  },
  {
    number: "15",
    slug: "contenido-inapropiado",
    icon: 'shield-alert',
    color: 'acid',
    title: "Contenido inapropiado",
    groups: [
      {
        intro: "Quedan prohibidos:",
        points: ["Skins.", "Nombres.", "Nicknames.", "Mensajes.", "Carteles.", "Libros.", "Construcciones."],
      },
      {
        intro: "Que contengan:",
        points: [
          "Contenido sexual explícito.",
          "Gore.",
          "Racismo.",
          "Xenofobia.",
          "Discriminación.",
          "Apología del odio.",
          "Cualquier contenido inapropiado para la comunidad.",
        ],
      },
    ],
    sanctions: [
      {
        infraction: "Contenido explícito en skins, carteles o libros",
        penalty: "Baneo 7 días",
        level: "ban",
      },
      {
        infraction: "Contenido racista, xenófobo o que promueva el odio",
        penalty: "Baneo 30 días",
        level: "ban",
      },
    ],
  },
  {
    number: "16",
    slug: "staff-y-autoridad",
    icon: 'gavel',
    color: 'purple',
    title: "Staff y autoridad",
    groups: [
      {
        points: [
          "El staff tiene la responsabilidad de mantener el orden, la seguridad y el correcto funcionamiento del servidor.",
          "Los jugadores deberán respetar las indicaciones del staff durante revisiones, investigaciones y eventos.",
          "Toda sanción deberá fundamentarse en estas normas o en conductas que, aun no estando descritas de forma literal, representen un abuso evidente, otorguen ventajas injustas o perjudiquen gravemente la experiencia de la comunidad.",
          "Las decisiones del staff podrán ser apeladas mediante los canales oficiales, siempre con respeto.",
        ],
      },
    ],
    sanctions: [
      {
        infraction: "Desobediencia de instrucciones del staff",
        penalty: "Agravante",
        level: "other",
        detail: "Desobedecer deliberadamente instrucciones legítimas del staff podrá justificar el aumento de la sanción correspondiente.",
      },
      {
        infraction: "Obstrucción de investigaciones",
        penalty: "Sancionable",
        level: "other",
        detail: "Podrá sancionarse incluso si el jugador no está directamente implicado en los hechos investigados.",
      },
    ],
  },
  {
    number: "17",
    slug: "gens-op",
    icon: 'coin',
    color: 'amber',
    title: "Gens OP",
    intro:
      "Normas propias de la modalidad Gens OP. Se suman a todas las anteriores, que también se aplican dentro de Gens.",
    groups: [
      {
        intro: "Ausencia (AFK):",
        points: [
          "Quedarse ausente está permitido: tus generadores siguen produciendo, pero al 10 %.",
          "Está prohibido simular actividad para conservar la producción completa o para sumar horas de renacer, racha o puntos del pase.",
        ],
      },
      {
        intro: "Macros y automatización:",
        points: [
          "Está prohibido automatizar la azada, la minería, las ventas, las dungeons o la recogida de premios.",
          "Está prohibido usar programas que respondan por ti al Reto del Chat o a cualquier otro evento.",
        ],
      },
      {
        intro: "Segundas cuentas. Está prohibido utilizarlas para:",
        points: [
          "Pasar dinero, generadores, llaves u objetos a tu cuenta principal.",
          "Cobrar dos veces la racha, las recompensas diarias, la meta semanal o los premios del clan.",
          "Entrar en la clasificación semanal o quitarle el puesto a otro jugador.",
        ],
      },
      {
        intro: "KOTH, clanes y clasificación:",
        points: [
          "Está prohibido pactar quién gana el KOTH, el Suministro o una guerra de clanes.",
          "Está prohibido dejarse matar o regalar puntos para subir a otro jugador o clan.",
        ],
      },
      {
        intro: "Fallos del juego:",
        points: [
          "Está prohibido duplicar generadores, llaves u objetos.",
          "Está prohibido aprovechar errores al renacer, vender, tradear o reclamar premios. Si encuentras uno, avisa al staff.",
        ],
      },
      {
        intro: "Compraventa e intercambios:",
        points: [
          "Está prohibido vender generadores, gemas, llaves, islas o cuentas por dinero real.",
          "Los intercambios por objetos del servidor están permitidos. Usa los sistemas oficiales de comercio y guarda pruebas.",
        ],
      },
    ],
    outro:
      "Además de la sanción, el staff podrá retirar el dinero, los generadores, los puntos y los premios conseguidos de forma ilegal, y excluir al jugador de la clasificación.",
    sanctions: [
      {
        infraction: "Simular actividad para no figurar como ausente",
        penalty: "Baneo 3 días",
        level: "ban",
        detail: "Si se hace con macros o autoclick, se aplica la sanción de automatización.",
      },
      {
        infraction: "Macros, autoclick y automatización",
        penalty: "Baneo 30 días",
        level: "ban",
      },
      {
        infraction: "Uso indebido de segundas cuentas",
        penalty: "Baneo 10 días",
        level: "ban",
        detail: "Si se han obtenido beneficios con ellas, el baneo será de 30 días.",
      },
      {
        infraction: "Amañar KOTH, eventos, clanes o clasificación",
        penalty: "Descalificación",
        level: "other",
        detail: "Se retirarán los premios. El staff podrá añadir un baneo según la gravedad y la reincidencia.",
      },
      {
        infraction: "Aprovechar fallos del juego",
        penalty: "Baneo 30 días",
        level: "ban",
        detail: "La duplicación de objetos, generadores o llaves se castiga con baneo permanente.",
      },
      {
        infraction: "Venta por dinero real",
        penalty: "Baneo permanente",
        level: "perm",
      },
    ],
  },
];

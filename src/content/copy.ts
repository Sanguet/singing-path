export const APP_NAME = 'Singing Path'

export const ROLE_NOTICE = {
  title: 'Singing Path',
  companion:
    'Singing Path es una compañera de práctica. Ordena qué practicar, mide el tono de forma simple y para si hay dolor.',
  limits:
    'No diagnostica, no reemplaza a un profesor y no promete resultados.',
  pitchLimits:
    'El indicador de tono no ve la laringe, la tensión, la respiración ni la calidad del sonido.',
  confirm: 'Leí el aviso y entendí los límites de esta app.',
}

export const HEALTH_COPY = {
  title: 'Chequeo de salud',
  intro: 'La salud va antes que la potencia. Si marcas una señal, hoy no hay práctica.',
  hydration: 'Hidrátate. No cantes si la voz está tomada o cansada.',
  painNotPractice: 'El dolor no es falta de práctica.',
  canPractice: 'Puedo practicar',
}

export const STOP_COPY = {
  title: 'La práctica está detenida',
  rest: 'Para. Descansa la voz. Hidrátate. No fuerces.',
  consult:
    'Consulta si la ronquera dura más de tres semanas, sobre todo sin resfriado. Consulta antes si hay sangre al toser, dificultad para tragar o respirar, un bulto en el cuello, dolor, o pérdida de voz durante más de unos días.',
  specialist:
    'El especialista indicado es un otorrinolaringólogo, que puede derivar a un logopeda.',
  noDiagnosis: 'Esta app no nombra la causa. Parar no es un diagnóstico.',
  stopButton: 'Parar: me duele o estoy ronco',
}

export const HONEST_START = {
  title: 'Punto de partida',
  frequent: 'Afinar mal al inicio es frecuente y, en la mayoría de los casos, se puede entrenar.',
  noVerdict: '“No tengo oído” no es un veredicto.',
  amusia:
    'La amusia congénita existe y es minoritaria; la investigación cita una prevalencia estimada del 1,5 %. Esta app no evalúa amusia.',
}

export const PHASE4_CLOSE =
  'Mix, estilo e interpretación son temas posteriores. Esta versión no los enseña como práctica. Belt y efectos no son la meta. Una clase con alguien que escuche es el paso razonable. La salud sigue primero.'

export const CLASS_NOTICE =
  'Una clase tiene sentido cuando hace falta que alguien oiga tensión, esfuerzo o calidad del sonido. El indicador de tono no mide eso.'

export const KARAFUN_LIMITS = [
  'El catálogo japonés de KaraFun es real y corto: 210 canciones con Japanese en el CSV oficial del 21 de diciembre de 2026.',
  'No todas las canciones admiten Battle.',
  'Battle pide Premium.',
  'KaraFun no graba la voz: el micrófono se oye en tiempo real y no queda una toma dentro de KaraFun.',
]

export const HELP_COPY = {
  title: 'Ayuda y límites',
  companion: ROLE_NOTICE.companion,
  limits: ROLE_NOTICE.limits,
  pitch: ROLE_NOTICE.pitchLimits,
  honest: HONEST_START.frequent,
  classNotice: CLASS_NOTICE,
  laterTopics:
    'Mix, estilo e interpretación son temas posteriores. Esta versión no los enseña como práctica.',
  support:
    'Si buscas orientación, un recurso externo es un apoyo, no una prueba de que esta app funcione. La investigación nombra, como orientación: Villagar en español; Peckham para práctica contemporánea; una clase cuando sea posible.',
  karafun:
    'KaraFun puede servir como apoyo externo para una canción real, fuera de la secuencia diaria. No hay integración: Singing Path no lee su URL ni importa su audio.',
  localData:
    'Los datos y las grabaciones quedan en este equipo. Si borras los datos del navegador, pierdes las grabaciones. No hay copia en la nube.',
}

export const SETTINGS_COPY = {
  title: 'Ajustes',
  local: 'El perfil, el progreso, el camino, las prácticas opcionales y las grabaciones están solo en este equipo.',
  warning:
    'Si borras los datos del navegador, pierdes las grabaciones. Esta versión no tiene copia de seguridad en la nube.',
  delete: 'Borrar datos locales',
  confirm: 'Esto borra perfil, progreso, grabaciones, camino y prácticas de canción real. ¿Confirmas?',
}

export const RANGE_COPY = {
  title: 'Rango cómodo',
  ask: 'Anota la nota más grave y la más aguda que puedes cantar sin esfuerzo ni dolor.',
  warn: 'No fuerces los extremos. Esta medición no pide agudos, belt ni gritar.',
  skip: 'No pude medir el rango',
  unmeasured: 'El rango no fue medido. Se usa un rango conservador.',
}

export const WARMUP_STEPS = [
  {
    id: 'posture',
    title: 'Postura',
    text: 'De pie, o sentado sin encorvarte. Sin tensión extra en el cuello.',
  },
  {
    id: 'breath',
    title: 'Respirar sin rigidez',
    text: 'Deja entrar el aire sin ponerte rígido. Esta app no pide un tipo de respiración con nombre de escuela.',
  },
  {
    id: 'sovte',
    title: 'Un ejercicio suave',
    text: 'Haz al menos uno: tarareo, trino de labios o pajita. Sin volumen alto y sin agudos. No hace falta hacer los tres.',
  },
]

export const WARMUP_DURATION =
  'La duración propuesta es el diseño de esta sesión, no una obligación igual para todo el mundo.'

export const FOCUS_COPY = {
  breath_stable: {
    title: 'Aire y emisión estable',
    text: 'Busca un sonido fácil y estable, sin potencia. Sin belt, sin agudos y sin efectos. Si aparece dolor o ronquera, para.',
  },
  pitch: {
    title: 'Afinación',
    text: 'Sostén la nota objetivo, dentro del rango en uso. El indicador, si aparece, es una ayuda para oír el error, no una nota de examen.',
  },
  resonance_registers: {
    title: 'Resonancia y registros',
    text: 'Nota dónde sientes el sonido, sin buscar fuerza. Presenta pecho y cabeza por separado, cada uno en un tramo cómodo. No hace falta vocabulario de una escuela.',
  },
  passaggio: {
    title: 'Paso entre pecho y cabeza',
    text: 'Recorre un tramo cómodo entre un registro y otro, sin salir del rango anotado. Si se corta o pide fuerza, para y baja. Esto no es mix.',
  },
}

export const FEEDBACK_LABELS = {
  continuous: 'Continuo',
  reduced: 'Reducido',
  end: 'Al final',
}

export const TODAY_SEQUENCE = ['Salud', 'Calentamiento', 'Un foco', 'Canción cómoda']

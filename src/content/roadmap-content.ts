import type { RoadmapStepId } from '../domain/types'

export interface RoadmapStepContent {
  id: RoadmapStepId
  shortLabel: string
  purpose: string
  action: string
  notMeaning: string
  completion: string
}

export const ROADMAP_CONTENT: RoadmapStepContent[] = [
  {
    id: 'app_purpose',
    shortLabel: 'Para qué es esta app',
    purpose:
      'Para saber que Singing Path ordena la práctica, mide el tono de forma simple y para si hay dolor. No diagnostica, no reemplaza a un profesor y no promete resultados.',
    action:
      'Lee el aviso y confírmalo. El indicador de tono no ve la laringe, la tensión, la respiración ni la calidad del sonido.',
    notMeaning: 'No es una clase. Confirmar el aviso no te convierte en cantante.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes para qué sirve esta app y qué no puede hacer.',
  },
  {
    id: 'when_to_stop',
    shortLabel: 'Cuándo parar',
    purpose: 'La salud va antes que la potencia.',
    action:
      'Reconoce las señales que paran la práctica: dolor, ronquera, pérdida de agudos, voz más grave de golpe, garganta irritada, esfuerzo al hablar o al cantar, carraspeo repetido, voz tomada o cansada. El NIDCD recomienda no cantar con la voz ronca o cansada. Si aparece una de esas señales, para.',
    notMeaning: 'No es un diagnóstico. El dolor no es falta de práctica.',
    completion: 'Completar este paso no significa que ya sepas cantar. Significa que sabes cuándo parar.',
  },
  {
    id: 'hydration_tired_voice',
    shortLabel: 'Hidratación y voz tomada',
    purpose:
      'Para no empezar a cantar con la voz tomada y para recordar el cuidado básico que ya pide esta app.',
    action:
      'Hidrátate. No cantes si la voz está tomada o cansada. Si ibas a practicar y la voz no está bien, descansa. El chequeo de salud de cada sesión vuelve a preguntarlo.',
    notMeaning: 'Hidratarte no cura una lesión. Esta app no indica un tratamiento.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que no se canta con la voz tomada.',
  },
  {
    id: 'when_to_consult',
    shortLabel: 'Cuándo consultar',
    purpose: 'Para saber cuándo el siguiente paso es un profesional, no otro ejercicio.',
    action:
      'Consulta si la ronquera dura más de tres semanas, sobre todo sin resfriado. Consulta antes si hay sangre al toser, dificultad para tragar o respirar, un bulto en el cuello, dolor, o pérdida de voz durante más de unos días. El especialista indicado es un otorrinolaringólogo, que puede derivar a un logopeda.',
    notMeaning: 'La app no nombra la causa. Leer este texto no es una consulta.',
    completion: 'Completar este paso no significa que ya sepas cantar. Significa que sabes cuándo consultar.',
  },
  {
    id: 'stop_during_session',
    shortLabel: 'Parar en la sesión',
    purpose: 'Para cortar la práctica en el momento, no solo al inicio.',
    action:
      'Durante el calentamiento, el foco o la melodía, usa “Parar: me duele o estoy ronco” si aparece dolor o ronquera. La práctica se detiene. No hay un botón para seguir un poco más. Descansa la voz y no fuerces.',
    notMeaning: 'Parar no es abandonar el aprendizaje. Seguir con dolor no acelera nada.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes cómo parar una sesión en curso.',
  },
  {
    id: 'pitch_not_verdict',
    shortLabel: 'Afinar mal al inicio',
    purpose: 'Para no tomar “no tengo oído” como veredicto.',
    action:
      'Lee que afinar mal al inicio es frecuente y, en la mayoría de los casos, se puede entrenar. La amusia congénita existe y es minoritaria; la investigación cita una prevalencia estimada del 1,5 %. La app no evalúa amusia.',
    notMeaning: 'No es un examen de oído. No diagnostica.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que el punto de partida no es un juicio sobre tu oído.',
  },
  {
    id: 'record_baseline',
    shortLabel: 'Grabar el antes',
    purpose: 'Para dejar un punto de partida y comparar más adelante.',
    action:
      'Espera la cuenta uno, dos, tres, cuatro. Luego empieza la grabación. La melodía queda en pantalla y no suena, para que el micrófono no la grabe. Puedes repetir la toma. Aunque suene mal, esa grabación es el “antes”.',
    notMeaning: 'La grabación no es una nota. No pide agudos, belt ni gritar.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que dejaste una grabación de línea de base.',
  },
  {
    id: 'hear_baseline',
    shortLabel: 'Oír el antes',
    purpose: 'Para oír el punto de partida, no solo guardarlo.',
    action:
      'Reproduce la grabación de línea de base. Óyela como un “antes”. No hace falta corregirla ahora.',
    notMeaning:
      'Oírte no es una nota de un profesor. La app no dice que la voz “esté mal” ni “esté bien”.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que oíste tu grabación de partida.',
  },
  {
    id: 'comfortable_range',
    shortLabel: 'Rango cómodo',
    purpose: 'Para que las melodías de práctica quepan en notas que salen sin esfuerzo.',
    action:
      'Anota la nota más grave y la más aguda sin esfuerzo ni dolor. No fuerces los extremos. Si no puedes medir el rango, se usa un rango conservador y queda marcado como no medido.',
    notMeaning: 'No es un récord. No pide agudos, belt ni gritar.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que el rango en uso quedó anotado, o quedó registrado como no medido.',
  },
  {
    id: 'posture',
    shortLabel: 'Postura',
    purpose: 'Para empezar el calentamiento por el cuerpo, antes de exigir la voz.',
    action:
      'En el calentamiento de una sesión, sigue la indicación breve de postura. De pie, o sentado sin encorvarte.',
    notMeaning: 'La app no corrige la postura con la cámara ni con el micrófono.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste la postura del calentamiento.',
  },
  {
    id: 'breath_no_stiffness',
    shortLabel: 'Respirar sin rigidez',
    purpose: 'Para preparar el aire sin ponerte rígido.',
    action:
      'Sigue la indicación de respiración del calentamiento. Sin rigidez. Esta app no pide un tipo de respiración con nombre de escuela.',
    notMeaning: 'No hay una técnica de marca. El micrófono no mide la respiración.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste la respiración del calentamiento.',
  },
  {
    id: 'gentle_exercise',
    shortLabel: 'Un ejercicio suave',
    purpose: 'Para despertar la voz con poco esfuerzo.',
    action:
      'Haz al menos uno de estos: tarareo, trino de labios o pajita. Sin volumen alto y sin agudos. No hace falta hacer los tres.',
    notMeaning: 'No es un tratamiento. No sustituye el resto del calentamiento.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que hiciste un ejercicio suave de calentamiento.',
  },
  {
    id: 'warmup_before_song',
    shortLabel: 'Calentar antes de cantar',
    purpose: 'Para no empezar en frío por la melodía.',
    action:
      'Completa el calentamiento de una sesión y pasa después al foco y a la melodía. La app no deja empezar la melodía si el calentamiento de esa sesión no está hecho. La duración propuesta es el diseño de la sesión, no una obligación igual para todo el mundo.',
    notMeaning: 'No hay un número de minutos obligatorio para todas las personas. Calentar no sustituye el foco.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que ya no empiezas en frío por la melodía.',
  },
  {
    id: 'one_focus',
    shortLabel: 'Un solo foco',
    purpose: 'Para no corregir todo a la vez.',
    action:
      'Lee que, en esta etapa, la sesión trabaja aire y emisión estable. La afinación, los registros y el paso entre ellos vienen después.',
    notMeaning: 'No es un juicio de si “tienes voz”.',
    completion: 'Completar este paso no significa que ya sepas cantar. Significa que sabes cuál es el foco de ahora.',
  },
  {
    id: 'easy_sound',
    shortLabel: 'Sonido fácil',
    purpose: 'Para buscar un sonido estable y cómodo, sin potencia.',
    action:
      'En una sesión de esta fase, haz el ejercicio de aire y emisión. Sin belt, sin agudos y sin efectos. Si aparece dolor o ronquera, para.',
    notMeaning: 'El indicador de tono, si aparece, no juzga este foco. Este foco no se mide como afinación.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste una sesión de aire y emisión estable.',
  },
  {
    id: 'one_thing',
    shortLabel: 'Una cosa por vez',
    purpose:
      'Para sostener el mismo foco el tiempo que la app pide para esta fase, en lugar de saltar de error en error.',
    action:
      'Sigue en aire y emisión mientras esa sea la fase actual. El mínimo para proponer el avance de fase es una regla de esta app: 4 sesiones completadas de la fase, sin parada por salud en la última. Esa cifra no sale de un ensayo. Marcar este paso no cambia la fase si todavía no confirmaste el avance.',
    notMeaning: '4 sesiones no declaran que la emisión ya es estable. Son una regla para ordenar el inicio.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste este foco en más de una sesión, o las sesiones que la app pide para proponer el avance.',
  },
  {
    id: 'short_melody',
    shortLabel: 'Melodía corta',
    purpose:
      'Para cantar, después del calentamiento y del foco, una melodía corta de Singing Path, dentro del rango en uso.',
    action:
      'No empieces la melodía sin calentar. La melodía cabe en tu rango. Puedes grabarla y oírla. Las canciones reales en inglés o en japonés no entran en este paso.',
    notMeaning: 'No es una canción comercial. Cantar la melodía no sustituye el foco.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que cantaste la melodía corta después del calentamiento.',
  },
  {
    id: 'see_pitch',
    shortLabel: 'Ver el tono',
    purpose: 'Para aprender a oír el error con una ayuda visible.',
    action:
      'En un ejercicio de afinación, mira el indicador de tono durante el intento. El modo de esta etapa, al empezar, es el continuo. Si el micrófono no detecta un tono usable, la app lo dice y no inventa un porcentaje.',
    notMeaning: 'El indicador no es una nota de un profesor ni un diagnóstico. No mide tensión ni salud.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que hiciste un intento de afinación con el indicador visible.',
  },
  {
    id: 'hold_note',
    shortLabel: 'Sostener una nota',
    purpose: 'Para tener un objetivo de tono claro, más chico que una canción.',
    action: 'Sostén una nota objetivo, dentro del rango en uso, con el modo de feedback vigente.',
    notMeaning: 'Acercarte una vez no significa afinar siempre.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que intentaste sostener una nota objetivo.',
  },
  {
    id: 'few_notes',
    shortLabel: 'Pocas notas',
    purpose: 'Para pasar de una nota a un dibujo corto, todavía dentro del rango.',
    action:
      'Canta una melodía corta de práctica, de pocas notas, después del calentamiento. Puede ser la melodía diaria, si cabe en este foco. No hace falta una canción comercial, ni letra en inglés o en japonés, para este paso.',
    notMeaning: 'No es un karaoke. No sustituye el foco de afinación.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que cantaste una melodía corta de pocas notas en una sesión de afinación.',
  },
  {
    id: 'keep_pitching',
    shortLabel: 'Seguir afinando',
    purpose: 'Para repetir el foco en varias sesiones breves, no en una maratón.',
    action:
      'Sigue las sesiones de la fase de afinación. La regla de avance de fase es la misma regla de producto de 4 sesiones, no un estudio. Marcar este paso no cambia la fase si todavía no confirmaste el avance.',
    notMeaning: 'Completar la fase no significa cantar afinado.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste las sesiones de afinación de esta versión.',
  },
  {
    id: 'hear_model_optional',
    shortLabel: 'Oír un modelo (opcional)',
    purpose:
      'La investigación nombra, como ayuda para practicar solo, grabarse, comparar con un modelo y usar un indicador al principio.',
    action:
      'Si la app tiene un modelo sonoro de la melodía de práctica, óyelo antes o después del intento. Si no lo tiene, este paso no aparece. No se pega una URL de YouTube ni se importa audio comercial.',
    notMeaning: 'Oír el modelo no sustituye cantar. Dejar este paso sin marcar no bloquea el camino.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que, si quisiste, oíste el modelo de la melodía de práctica.',
  },
  {
    id: 'where_sound',
    shortLabel: 'Dónde suena',
    purpose: 'Para empezar a notar el sonido, sin buscar fuerza.',
    action:
      'En una sesión de esta fase, sigue el ejercicio introductorio de resonancia. Sin pedir el extremo del rango. Si la app no puede oír la resonancia, confirma tú que hiciste el ejercicio.',
    notMeaning: 'No es mix, ni un color de sonido de una escuela. Más fuerte no es el objetivo.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste el ejercicio introductorio de resonancia.',
  },
  {
    id: 'two_registers',
    shortLabel: 'Dos registros',
    purpose:
      'Para presentar pecho y cabeza de forma introductoria, cada uno en un tramo cómodo, antes de pedir el paso entre ellos.',
    action:
      'Sigue el ejercicio de la sesión. Quédate en el rango cómodo. Si hubo dolor o esfuerzo, el paso no se da por hecho: se aplica la parada de salud.',
    notMeaning:
      'No hace falta nombrar modos de CVT, figuras de Estill ni bel canto. Belt, falsete como meta y mix no entran en este paso.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste el ejercicio introductorio de pecho y cabeza.',
  },
  {
    id: 'keep_registers',
    shortLabel: 'Seguir en registros',
    purpose: 'Para repetir este foco antes de pasar al paso entre pecho y cabeza.',
    action:
      'Sigue las sesiones de esta fase. La regla de avance sigue siendo la de 4 sesiones completadas, regla de producto, no un estudio.',
    notMeaning: 'Completar la fase no significa dominar los registros.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que repetiste el foco de resonancia y registros.',
  },
  {
    id: 'comfortable_pass',
    shortLabel: 'Recorrido cómodo',
    purpose: 'Para pasar de un registro a otro sin salir del rango anotado y sin forzar.',
    action: 'Sigue el ejercicio de la sesión. Si el recorrido pide una nota fuera del rango en uso, esa nota no se pide.',
    notMeaning: 'No es mix. No hay que llegar al extremo del rango.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que recorriste una sesión del paso entre pecho y cabeza, en un tramo cómodo.',
  },
  {
    id: 'if_it_breaks',
    shortLabel: 'Si se corta',
    purpose: 'Para tratar un corte o un esfuerzo como señal para no empujar.',
    action:
      'Si el paso entre registros duele, raspa o pide fuerza, para ese intento. Vuelve a un tramo cómodo o termina la sesión. Si hay dolor o ronquera, se aplica la parada de salud. Si en esa sesión hubo parada por salud, el paso de práctica no se marca por esa sesión.',
    notMeaning: 'La app no diagnostica por qué se cortó el sonido.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes parar y bajar si el paso entre registros se corta o pide fuerza.',
  },
  {
    id: 'keep_pass',
    shortLabel: 'Seguir el paso',
    purpose: 'Para repetir el foco en varias sesiones.',
    action:
      'Sigue las sesiones de esta fase. Al terminar, mix, estilo e interpretación siguen siendo temas posteriores. Belt y efectos siguen fuera de la práctica.',
    notMeaning: 'Completar el paso no significa que el paso entre registros ya sea parejo.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que repetiste el foco del paso entre pecho y cabeza.',
  },
  {
    id: 'sing_melody',
    shortLabel: 'Cantar la melodía',
    purpose:
      'Para volver a la melodía corta cuando ya se recorrieron los focos, todavía después del calentamiento y dentro del rango.',
    action: 'Completa una sesión con calentamiento, el foco que corresponda, y la melodía. Graba si quieres.',
    notMeaning: 'Cantar la melodía otra vez no sustituye los focos anteriores.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que volviste a cantar la melodía corta dentro de una sesión completa.',
  },
  {
    id: 'comfortable_key',
    shortLabel: 'Tonalidad cómoda',
    purpose: 'Para que la melodía de práctica quepa en tu rango, también si el rango no se midió.',
    action:
      'Canta la melodía de la sesión. Tiene que caber en el rango en uso. Si el rango no se midió, la app usa el rango conservador y lo dice. No pidas una tonalidad más aguda para “llegar más alto”.',
    notMeaning: 'Una tonalidad cómoda no es un premio. No autoriza a salir del rango.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que cantaste la melodía dentro del rango en uso.',
  },
  {
    id: 'melody_not_enough',
    shortLabel: 'La melodía no basta',
    purpose: 'Para recordar que el repertorio motiva y no es el único entrenamiento.',
    action:
      'En una sesión, haz el foco y después la melodía. Completar solo la melodía, sin el foco, no marca la sesión como completa.',
    notMeaning: 'Cantar la melodía no reemplaza salud, calentamiento ni el foco del día.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que usaste la melodía junto con el foco, no en lugar del foco.',
  },
  {
    id: 'record_closing',
    shortLabel: 'Grabar al cierre',
    purpose: 'Para guardar una toma de la melodía al terminar la sesión.',
    action: 'Al cierre, graba la melodía. Puedes repetir la toma. Esa grabación queda en este equipo.',
    notMeaning: 'La grabación no es una nota de canto. No se sube a un servidor.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que guardaste una toma de la melodía al cierre.',
  },
  {
    id: 'less_help',
    shortLabel: 'Menos ayuda',
    purpose: 'Para practicar sin mirar el indicador todo el tiempo.',
    action:
      'Cuando la app proponga pasar del modo continuo al modo reducido, acepta o quédate un tiempo más. No dejes el modo continuo como costumbre permanente. El umbral de precisión es una regla de esta app, no un estudio.',
    notMeaning: 'Retirar ayuda no es un premio ni una prueba de que ya cantas bien.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que aceptaste practicar con menos ayuda en pantalla, o que la app registró ese modo.',
  },
  {
    id: 'result_at_end',
    shortLabel: 'Resultado al final',
    purpose: 'Para cantar el intento sin el indicador, y ver después si el tono se acercó.',
    action:
      'Cuando la app proponga el modo “al final”, acepta o quédate un tiempo más en el modo reducido. En ese modo, mientras cantas no ves el indicador. Si no hubo tono usable, la app lo dice.',
    notMeaning: 'Ver el resultado al final no declara que ya sepas cantar.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que hiciste un intento de afinación en modo “al final”, con el resultado mostrado al terminar.',
  },
  {
    id: 'hear_myself',
    shortLabel: 'Oírme después',
    purpose: 'Para usar la grabación como la ayuda que queda cuando la pantalla ya no corrige durante el intento.',
    action:
      'Reproduce una grabación posterior a la línea de base. Anota si al oírte notas dolor, esfuerzo o fatiga. Si aparece dolor o ronquera, para.',
    notMeaning: 'Oírte no es una nota de un profesor.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que oíste una toma posterior a la línea de base.',
  },
  {
    id: 'note_effort',
    shortLabel: 'Anotar esfuerzo',
    purpose: 'Para dejar registro de cómo quedó la voz al cerrar, no solo de si la sesión se hizo.',
    action:
      'Al cierre de una sesión, anota si hubo dolor, esfuerzo o fatiga. Si marcas dolor o ronquera, la sesión se detiene y no cuenta como completada.',
    notMeaning: 'Anotar esfuerzo no es un diagnóstico. El dolor no se anota como falta de práctica.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que anotaste, al cierre, si hubo dolor, esfuerzo o fatiga.',
  },
  {
    id: 'brief_again',
    shortLabel: 'Otro día, otra vez',
    purpose: 'Para practicar de forma breve y repetida, no en una maratón.',
    action:
      'Vuelve otro día y haz otra sesión corta: salud, calentamiento, un foco, melodía. No hace falta alargar la sesión para “recuperar” un día. No hay un número fijo de días para este paso.',
    notMeaning: 'Volver otro día no es una racha. Faltar un día no es un fallo del camino.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que hiciste práctica breve en más de un día.',
  },
  {
    id: 'before_after',
    shortLabel: 'Antes y después',
    purpose: 'Para oír el punto de partida y una toma posterior de la misma melodía.',
    action:
      'Reproduce la línea de base y, si existe, la toma posterior. Si aparece una cifra de afinación, el texto dice que mide tono, no técnica ni salud. Si todavía no hay toma posterior, el paso espera: no se marca en falso.',
    notMeaning: 'La comparación no dice que la voz “mejoró” en calidad.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que oíste el antes y una toma posterior de la misma melodía.',
  },
  {
    id: 'real_song_optional',
    shortLabel: 'Canción real (opcional)',
    purpose:
      'Si quieres, para cantar una canción real, a menudo en inglés o en japonés, fuera de la secuencia diaria.',
    action:
      'Este paso es opcional. La práctica diaria sigue en las melodías cortas de Singing Path. Si quieres una canción real, la recomendación es KaraFun. Canta allí. Luego, en Singing Path, graba tu voz, anota el nombre de la canción y el de la app. El puntaje es opcional: puedes dejarlo vacío. Límites de KaraFun hallados el 21 de diciembre de 2026: el catálogo japonés es real y corto, 210 canciones con Japanese en el CSV oficial de ese día; no todas las canciones admiten Battle; Battle pide Premium; KaraFun no graba la voz. Singing Path no lee una URL de KaraFun ni importa su audio. Antes de cantar, vale el mismo chequeo de salud.',
    notMeaning:
      'No sustituye salud, calentamiento, foco ni la melodía diaria. Un puntaje de karaoke no mide si ya sabes cantar. Un puntaje vacío no es un cero ni un fallo. Dejar este paso sin completar no bloquea el camino.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que, si quisiste, practicaste una canción real fuera de la secuencia y guardaste tu propia grabación.',
  },
  {
    id: 'health_still_first',
    shortLabel: 'La salud sigue primero',
    purpose: 'Para que la etapa avanzada no se lea como permiso para forzar.',
    action:
      'Antes de cualquier práctica, también en esta etapa, haz el chequeo de salud. Si hay dolor, ronquera u otra señal de parada, no cantes. El dolor sigue sin ser falta de práctica.',
    notMeaning: 'Llegar a la etapa avanzada no cambia las señales de parada.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que la salud sigue yendo antes que cualquier tema posterior.',
  },
  {
    id: 'keep_sequence',
    shortLabel: 'Seguir la secuencia',
    purpose: 'Para que el plan de hoy siga siendo la práctica, también cuando el camino nombra temas posteriores.',
    action:
      'Sigue la sesión diaria: salud, calentamiento, un foco, melodía corta. El camino no reemplaza esa secuencia. No hay una lista libre de ejercicios avanzados.',
    notMeaning: 'Nombrar un tema posterior no agrega ese tema a la sesión de hoy.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que la práctica diaria sigue siendo la secuencia de esta app.',
  },
  {
    id: 'mix_later',
    shortLabel: 'Mix, tema posterior',
    purpose: 'Para saber que el mix existe como tema posterior, y que esta versión no lo enseña.',
    action:
      'Lee que, después de la base de esta versión, un tramo posterior puede incluir el mix. Esta app no da ejercicios de mix, no pide mezclar registros como meta, y no presenta el mix como el método de Singing Path. Si más adelante trabajas ese tema, los mismos límites de salud siguen: sin dolor, sin ronquera, sin forzar, y con alguien que escuche cuando haga falta.',
    notMeaning: 'Leer este paso no te enseña mix. Completar la etapa intermedia no abre un curso de mix.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que el mix es un tema posterior, fuera de la práctica de esta versión.',
  },
  {
    id: 'style_later',
    shortLabel: 'Estilo, tema posterior',
    purpose: 'Para saber que el estilo es un tema posterior, y que esta versión no lo enseña.',
    action:
      'Lee que el estilo queda para después de la base. Esta app no da un curso de estilos, no pide imitar un género como objetivo de la sesión diaria, y no presenta un estilo como el método de Singing Path. Las canciones que quieras cantar pueden estar en inglés o en japonés; eso no cambia la secuencia diaria ni los límites de salud.',
    notMeaning: 'Nombrar el estilo no es enseñarlo. Una canción real opcional no es un curso de estilo.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que el estilo es un tema posterior, fuera de la práctica de esta versión.',
  },
  {
    id: 'interpretation_later',
    shortLabel: 'Interpretación, tema posterior',
    purpose: 'Para saber que la interpretación es un tema posterior, y que esta versión no la enseña.',
    action:
      'Lee que la interpretación queda para después de la base. Esta app no da un curso de interpretación, no puntúa “cantar con sentimiento”, y no presenta la interpretación como el método de Singing Path. Si más adelante trabajas ese tema, siguen valiendo la salud, el rango cómodo y una clase cuando haga falta que alguien escuche.',
    notMeaning: 'Nombrar la interpretación no es enseñarla. Un puntaje de karaoke no mide interpretación.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que la interpretación es un tema posterior, fuera de la práctica de esta versión.',
  },
  {
    id: 'belt_not_goal',
    shortLabel: 'Belt y efectos no son la meta',
    purpose: 'Para no tomar la etapa avanzada como una puerta a belt, agudos o efectos.',
    action:
      'Lee que belt, agudos como objetivo y efectos no son la meta de esta versión. La investigación y los currículos revisados dejan esos temas para cuando hay una base, y esta app no los abre como práctica. Si un ejercicio pide fuerza, volumen alto o una nota fuera del rango en uso, no lo hagas aquí.',
    notMeaning: 'Evitar belt y efectos no es quedarse atrás. Es el límite de esta versión.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que belt y efectos no son la meta de Singing Path.',
  },
  {
    id: 'no_brand_method',
    shortLabel: 'Sin método de marca',
    purpose: 'Para no confundir Singing Path con CVT, Estill, bel canto u otra escuela.',
    action:
      'Lee que esas escuelas son sistemas coherentes, y que la investigación no las ordena entre sí. Singing Path no usa su vocabulario como método propio y no se presenta como una de ellas. Un libro o un canal pueden orientar; no te oyen.',
    notMeaning: 'No elegir una marca no significa que esta app sea un método probado.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que Singing Path no es un método de marca.',
  },
  {
    id: 'real_song_health',
    shortLabel: 'Canción real y salud',
    purpose: 'Para que una canción en inglés o en japonés no salte el freno de salud.',
    action:
      'Si haces la práctica opcional de canción real, empieza por el chequeo de salud. Si hay una señal para parar, no cantes esa canción. Elige, si puedes, una tonalidad que no te saque del rango cómodo. El puntaje, si aparece, es opcional y no mide salud.',
    notMeaning: 'Una canción que te gusta no autoriza a forzar. El karaoke no reemplaza la sesión diaria.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que una canción real, si la practicas, sigue los mismos límites de salud.',
  },
  {
    id: 'seek_help',
    shortLabel: 'Cuándo buscar ayuda',
    purpose: 'Para saber cuándo hace falta alguien que escuche lo que la app no oye.',
    action:
      'Una clase tiene sentido cuando hace falta que alguien oiga tensión, esfuerzo o calidad del sonido. El indicador de tono no ve la laringe, la tensión, la respiración ni la calidad del sonido. Singing Path no reemplaza a un profesor. Pedir una clase no es un fracaso. Los temas posteriores, si algún día los trabajas, son un momento razonable para esa escucha.',
    notMeaning: 'Completar el camino no sustituye esa escucha. No hay un plazo en el que debas “ya saber cantar”.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes cuándo pedir ayuda de alguien que escuche.',
  },
  {
    id: 'path_does_not_close',
    shortLabel: 'El camino no cierra',
    purpose: 'Para cerrar esta versión sin declarar un final del aprendizaje.',
    action:
      'Lee que recorrer los pasos de principiante, intermedio y avanzado registra práctica. No hay fecha de término. Puedes seguir con la sesión diaria, con la salud primero. Si quieres una canción real, sigue siendo opcional. Si hace falta que alguien oiga la voz, una clase sigue teniendo sentido.',
    notMeaning:
      'No hay un mensaje de “ya sabes cantar”. No hay un nivel de cantante. Los días de cada paso siguen siendo un registro, no una meta.',
    completion:
      'Completar este paso no significa que ya sepas cantar. Significa que sabes que este camino no cierra el aprendizaje.',
  },
]

export function roadmapContentById(id: RoadmapStepId): RoadmapStepContent {
  const content = ROADMAP_CONTENT.find((step) => step.id === id)
  if (!content) throw new Error(`Falta el texto del paso ${id}`)
  return content
}

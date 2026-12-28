/* Textos de la portada de tuprimeapp.com · ESPAÑOL (fuente). Traducciones: en.js, de.js, fr.js y pt-BR.js con la MISMA estructura.
   No traducir: lang, los nombres de iconos ('home', 'habit'…), los nombres de capturas ('iphone-1'…), 'PRO', 'FREE' ni el correo.
   Precios: importes de España (nota «Precios en España…»), con el formato numérico de cada idioma. */
const W={
 lang:'es',
 nav:['Funciones','Dispositivos','Precios','Privacidad','Preguntas'],
 /* De la bienvenida de la app (Welcome V2 F2) */
 eyebrow:'TE DAMOS LA BIENVENIDA',
 title:['Tu mejor versión empieza ','hoy.'],
 lead:'Hábitos, tareas, notas, objetivos, estudios, gimnasio y tu calendario en una sola app. Sin anuncios y sin rastreo. Para iPhone, iPad, Mac y Apple Watch.',
 motto:'Tu tiempo. Tus objetivos. Tu mejor versión.',
 cta:'Apúntate a la beta',cta2:'Ver qué incluye',
 /* Módulos: frases de la descripción aprobada (ficha v3 §1.4), acortadas sin añadir promesas */
 mods:[
  ['home','Inicio','Tu día en una pantalla: lo que toca hoy, sin saltar de una app a otra.','iphone-1'],
  ['habit','Hábitos','Diarios o para días concretos, con meta de veces, tiempo o cantidad. Sigue tu racha y recibe avisos a tu hora.','iphone-2'],
  ['task','Tareas, proyectos y listas','Tareas con fecha, subtareas y foto; proyectos por fases; listas con categorías y plantillas.','iphone-3'],
  ['cal','Calendario','Tus eventos y tus hábitos en vista de día, semana o mes, junto a tu Calendario de Apple.','iphone-5'],
  ['focus','Enfoque','Temporizador, Pomodoro o modo libre para concentrarte en una tarea, un proyecto o un hábito.','iphone-9'],
  ['book','Estudios','Tus asignaturas con su horario de clases y la cuenta atrás de cada examen.','iphone-7'],
  ['gym','Gimnasio','Rutinas con series, repeticiones y peso, y más de 120 ejercicios con su imagen.','iphone-4'],
  ['note','Notas','Notas que se guardan solas. Fija las importantes y vincúlalas a una tarea.','iphone-8'],
  ['target','Objetivos','Objetivos paso a paso, con su ritmo y un botón rápido en Inicio.','iphone-6'],
  ['plan','Plan del año','Decide cómo quieres que sea tu año y conviértelo en objetivos y hábitos.','iphone-12','PRO'],
  ['chart','Progreso','Tu racha, tu semana y lo que dicen tus datos, de un vistazo.','iphone-11']],
 quick:['Crear al momento','Toca «+» y crea un hábito, una tarea, un proyecto o un evento desde cualquier pantalla.','iphone-10'],
 devices:[['iphone','iPhone','Todo tu día en el bolsillo, con widgets en la pantalla de inicio y de bloqueo.','iphone-1','TUprime en el iPhone'],['ipad','iPad','Más espacio para planificar tu semana y tus estudios.','ipad-1','TUprime en el iPad'],['mac','Mac','Una app pensada para el Mac, con tu día en una ventana.','mac-1','TUprime en el Mac'],['watch','Apple Watch','Mi día, tus hábitos y el próximo evento en la muñeca.','watch-1','TUprime en el Apple Watch']],
 sync:'Inicia sesión con Apple y tus datos se sincronizan entre tu iPhone, tu iPad y tu Mac.',
 free:['Todos los módulos: Hábitos, Tareas y proyectos, Listas, Notas, Objetivos, Estudios, Gimnasio, Calendario y Enfoque.','Widgets, Apple Watch y app para Mac.','Sincronización entre iPhone, iPad y Mac al iniciar sesión con Apple.','Recordatorios, Alerta superior, Apple Salud en tus hábitos y Calendario de Apple.','Sin anuncios y sin rastreo.','Con un número limitado de elementos activos en cada módulo.'],
 pro:['Más espacio en todos los módulos.','El Mapa de Tiempo, con tus huecos libres del día y de la semana.','Documentos PDF en tus tareas y subcarpetas en tus listas.','Casillas, carpetas, etiquetas, plantillas y búsqueda en el texto de tus notas.','Hitos y avance automático de tus objetivos.','Temario y repasos en Estudios; progresión, récords y estadísticas en Gimnasio.'],
 prices:[['Mensual','5,99 €','/mes',''],['Anual','39,99 €','/año','2 semanas gratis con el plan anual · 3,33 €/mes, facturado anualmente'],['Para siempre','99,99 €','· pago único','']],
 priceNotes:['PRO se podrá comprar cuando TUprime salga en la App Store. En la beta, las compras de PRO son de prueba y no se cobran.','Precios en España, IVA incluido; pueden variar según el país.','La suscripción se renueva automáticamente salvo que la canceles al menos 24 horas antes de que acabe el periodo. Gestiónala en los Ajustes de tu cuenta de Apple.','Si dejas PRO, no pierdes nada de lo que has creado.'],
 privacy:[['eye','Sin anuncios y sin rastreo','Ni publicidad, ni analítica, ni seguimiento. Tampoco en esta web: no usa cookies.'],['user','Sin cuenta, si quieres','Usa TUprime sin registrarte: lo que creas se queda en tu dispositivo.'],['sync','Tu cuenta, solo para sincronizar','Si inicias sesión con Apple, tus datos se guardan en tu cuenta para llegar a tus otros dispositivos. No se usan para nada más.'],['trash','Papelera de 30 días','Lo que eliminas en hábitos, tareas, listas, notas y objetivos se recupera durante 30 días.'],['down','Tus datos son tuyos','Descarga tus datos o elimina tu cuenta desde la app, cuando quieras.']],
 faq:[['¿Necesito crear una cuenta?','No. Puedes usar TUprime sin cuenta. Si inicias sesión con Apple, tus datos se sincronizan entre tu iPhone, tu iPad y tu Mac.'],['¿Cuánto cuesta?','TUprime es gratis para el día a día. Cuando salga en la App Store, PRO costará 5,99 €/mes, 39,99 €/año (con 2 semanas gratis la primera vez) o 99,99 € en un pago único. Precios en España, IVA incluido.'],['¿Qué pasa si dejo PRO?','No pierdes nada de lo que has creado.'],['¿En qué dispositivos funciona?','En iPhone, iPad, Mac y Apple Watch.'],['¿Qué hace con mis datos de Apple Salud?','Solo lee lo que necesitan los hábitos que conectes: pasos, distancia caminando y corriendo, distancia nadando, pisos, minutos de ejercicio, horas de pie y tus entrenamientos de los deportes de esos hábitos (tipo, cuándo empieza, duración y distancia); y tu peso, para los objetivos de peso. No escribe nada en Salud y nunca lo usa para publicidad. Las muestras se quedan en tu dispositivo; si activas «Compartir con mis otros dispositivos», solo se guarda en tu cuenta el total de cada hábito y día.'],['¿Cómo os escribo?','A soporte@tuprimeapp.com. También tienes la página de soporte.']],
 legal:['Política de privacidad','Condiciones de uso','Soporte'],
 meta:{title:'TUprime · Tu mejor versión empieza hoy',description:'Hábitos, tareas, notas, objetivos, estudios, gimnasio y tu calendario en una sola app. Sin anuncios y sin rastreo. Para iPhone, iPad, Mac y Apple Watch.'},
 /* Cabeceras de sección: [antetítulo, título, subtítulo] */
 sec:{funciones:['TODO EN UN SOLO LUGAR','Tu día en una pantalla','Secciones que trabajan juntas. Toca una para verla.'],
  dispositivos:['IPHONE · IPAD · MAC · APPLE WATCH','Donde estés, tu día te sigue'],
  precios:['FREE Y PRO','Gratis para el día a día','Con PRO tienes más espacio para todo y desbloqueas lo demás.'],
  privacidad:['TUS DATOS SON TUYOS','Sin anuncios y sin rastreo','Ni publicidad ni seguimiento, en la app ni en esta web.'],
  preguntas:['PREGUNTAS FRECUENTES','Lo que más nos preguntan']},
 plans:{free:'Gratis para el día a día',pro:'Más espacio para todo y además:'},
 /* Etiquetas de accesibilidad y pie */
 ui:{secciones:'Secciones',idioma:'Idioma',legal:'Legal',tema:'Tema',aClaro:'Cambiar a tema claro',aOscuro:'Cambiar a tema oscuro',inicio:'TUprime, inicio',pendiente:'Captura final pendiente',carrusel:'carrusel',diapositiva:'diapositiva',carAnt:'Aparato anterior',carSig:'Aparato siguiente',carDe:'de',enIphone:'TUprime en el iPhone',pie:'© 2026 TUprime · Sin cookies, sin analítica y sin recursos externos.'},
 mail:'soporte@tuprimeapp.com'};

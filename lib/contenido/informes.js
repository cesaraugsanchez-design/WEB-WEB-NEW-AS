/**
 * La Semanal — informe de mercado asegurador de ASSANCH.
 *
 * EL PDF NO SE PUBLICA. Solo se publican imagenes de sus paginas, para que
 * quien entre pueda leer el informe sin obtener el archivo. Esconder un boton
 * de descarga no protege nada: la URL del PDF seguiria siendo accesible.
 *
 * Eso NO impide una captura de pantalla, y ninguna tecnologia lo impide. Lo que
 * consigue es que nadie se lleve el documento original.
 *
 * ANTES DE PUBLICAR: se elimina el apartado «Implicaciones para Assanch»
 * —lectura estrategica interna de la firma— para que el informe se pueda
 * compartir con personal externo. Se hace al convertir, con el cuarto argumento
 * del script, no despues: si la pagina llega a public/ ya es publica.
 *
 * COMO ANADIR UN INFORME:
 *   1. Localizar la pagina del apartado interno:
 *        swift herramientas/buscar-apartado.swift informe.pdf "Implicaciones para Assanch"
 *      Aparece dos veces: en el indice (pag. 2) y en la seccion. Solo se excluye
 *      la seccion. Si continua en la pagina siguiente, se excluyen las dos.
 *   2. Convertir excluyendola:
 *        swift herramientas/pdf-a-imagenes.swift informe.pdf public/informes/AAAA-MM-DD 2.0 7
 *   3. Anadir una entrada AL PRINCIPIO de este array, con el numero de paginas
 *      RESULTANTE, no el del PDF original.
 *   4. NO copiar el PDF a public/. Guardarlo fuera del repositorio.
 *
 * `resumen` NO es un adorno de la tarjeta: el informe se publica como imagenes,
 * ilegible para un lector de pantalla, y ese texto es la unica via de acceso
 * para quien no ve. Tambien es lo unico que puede indexar un buscador.
 *
 * DESDE SEM45 el resumen es un preambulo, por indicacion de ASSANCH: dos
 * parrafos como maximo, en lenguaje llano, que den una vista a alto nivel del
 * enfoque del informe, sin mezclar temas ni enumerar cifras. Los parrafos se
 * separan con \n\n. Los informes anteriores conservan el resumen largo.
 */

const paginas = (fecha, n) =>
  Array.from({ length: n }, (_, i) => `/informes/${fecha}/${String(i + 1).padStart(2, '0')}.png`)

export const informes = [
  {
    slug: '2026-12-17',
    semana: 51,
    titulo: 'El año en que la catástrofe no llegó: US$90,000 millones y una factura que nadie debe dar por buena',
    fecha: '2026-12-17',
    /* Versión resumida, a petición de ASSANCH: solo portada, resumen ejecutivo
       y las tres secciones principales (páginas 1 a 5). Fuera, al convertir,
       el anexo de siniestralidad (6), «Implicaciones para Assanch» (7) y el
       pronóstico con las fuentes (8).

       La página 5 muestra a aliadas que perdieron cuota en el año (Reservas,
       Sura, Humano). ASSANCH decidió publicarla: es dato público de cuotas,
       no de solvencia ni de sanciones. */
    resumen:
      'Esta edición cierra el año con una idea: 2026 fue tranquilo en catástrofes, pero un año tranquilo no cambia la tendencia de fondo.\n\nRepasa el balance mundial de pérdidas aseguradas, la perspectiva de Fitch para el seguro latinoamericano en 2027 y cómo se movieron las cuotas del mercado dominicano en el último año.',
    paginas: paginas('2026-12-17', 5),
  },
  {
    slug: '2026-11-06',
    semana: 45,
    titulo: 'La Ley 88-26 aplaza a 2028 la responsabilidad penal de las empresas, tras un jueves en que llegó a estar vigente',
    fecha: '2026-11-06',
    /* La lectura estratégica ocupa la página 10 y el comienzo de la 11. La 10
       se excluye al convertir; de la 11 se recorta la banda superior, con el
       último punto, y se conservan el pronóstico y las fuentes.

       Desde esta edición el resumen es un preámbulo breve, a petición de
       ASSANCH: dos párrafos como máximo, en lenguaje llano, con el enfoque del
       informe y no su lista de cifras. Los párrafos se separan con \n\n. */
    resumen:
      'Esta edición mira hacia dónde se está moviendo el riesgo que termina en un reclamo: en las leyes que cambian de fecha, en los daños pequeños que se repiten y en la rapidez con que se paga después de una catástrofe.\n\nSuma además una mirada nueva a la crisis eléctrica dominicana y a la forma en que llega al seguro, y cierra con el pronóstico del tiempo para Santo Domingo.',
    paginas: paginas('2026-11-06', 11),
  },
  {
    slug: '2026-10-30',
    semana: 44,
    titulo: 'El seguro obligatorio de vehículos quedó sin marco: dos resoluciones suspendidas y un tarifario anulado',
    fecha: '2026-10-30',
    /* Se publica sin dos páginas del original, además de la lectura estratégica
       (10): la 9, de solvencia, porque señala por nombre a Atlántica Seguros
       bajo el mínimo legal, el mismo dato que ASSANCH decidió retirar en la
       edición del 28 de octubre. Y la página 7 se recorta bajo la tabla: su
       comentario habla de la cartera de clientes de la firma y de su riesgo de
       concentración de cobro. Este resumen tampoco entra en ninguno de los dos. */
    resumen:
      'El dato de la semana es dominicano y regulatorio. La Segunda Sala del Tribunal Superior Administrativo anuló las resoluciones 09/2023 y 12/2023 que crearon el tarifario obligatorio de la Superintendencia, al acoger el recurso de 20 aseguradoras por vulneración de la reserva de ley tributaria. En paralelo, la propia Superintendencia mantiene suspendidas las resoluciones 05-2025 y 07-2025, que modificaban los límites mínimos y las tarifas del seguro obligatorio de vehículos, de modo que rige la Resolución 010-2002 mientras corre una consulta pública de seis meses. Desde el 29 de octubre la DGII cobra el marbete con un alza de 33.3 %, la primera desde 2016, sobre 2,136,468 vehículos hábiles, en un trámite que no verifica la póliza obligatoria. En el global, el recuento de Aon cierra nueve meses con US$204,000 millones de pérdida económica y US$91,000 millones asegurados: 55 % del daño quedó sin cobertura. En la región, el terremoto de Colombia de agosto deja US$9,600 millones de daño económico y US$1,900 millones asegurados, cuatro de cada cinco pesos sin cobertura, y WTW Colombia acordó adquirir el corretaje de ARESS, sujeto a la aprobación de la Superintendencia Financiera. Los anexos miden el mercado dominicano: primas de RD$80,534 millones a junio, 6.46 % más que un año antes, con agropecuario, fianzas y transporte de carga como los ramos que más crecen e incendio y líneas aliadas a la baja; tres compañías concentran 55.1 % de las primas y las diez primeras 89.49 %; y salud y vehículos suman dos de cada tres pesos de los RD$62,170 millones de siniestros incurridos en 2025. Cierra el pronóstico para Santo Domingo, con las alertas por la vaguada ya descontinuadas.',
    paginas: paginas('2026-10-30', 9),
  },
  {
    slug: '2026-10-28',
    semana: 44,
    titulo: 'Seis trimestres sin un evento de US$10,000 millones; el CCRIF pagó a Panamá en catorce días sin ajustar una sola pérdida',
    fecha: '2026-10-28',
    /* Se publica sin la sección de República Dominicana (página 5 del
       original): señalaba por nombre a una aseguradora aliada de la firma bajo
       el mínimo legal de solvencia. Es dato público de la Superintendencia,
       pero ASSANCH decidió no exhibirlo en su propio portal. Por eso este
       resumen tampoco entra en lo local. */
    resumen:
      'Tres frentes sin hilo común. En el global, el informe trimestral de Gallagher Re cifra en US$92,000 millones las pérdidas aseguradas por catástrofe entre enero y septiembre, el total más bajo para nueve meses desde 2019 y 29 % por debajo del promedio decenal, con seis trimestres consecutivos sin un solo evento por encima de US$10,000 millones; la tormenta convectiva severa aportó cerca del 60 %. La consecuencia llega a la mesa del 1 de enero: J.P. Morgan proyecta recortes de 10 % a 20 % en tarifas de catástrofe y Fitch anticipa condiciones más laxas —límites mayores, definiciones de evento más amplias—, lo que para el ajuste significa más discusión de alcance y de agregación dentro de cada expediente, no menos. En la región, el riesgo se cobró por parámetro: el CCRIF liquidó US$17.4 millones a Panamá en catorce días por el sismo del 9 de octubre, sin inspección, y el Programa Mundial de Alimentos contrató coberturas paramétricas de ciclón por US$11.6 millones para Haití y República Dominicana, país que sigue fuera del CCRIF. El paramétrico entrega velocidad pero no fija deducible, extensión ni nexo causal. El anexo mide la duración del expediente de daños con el informe de Finch Claims sobre 9,333 expedientes en Estados Unidos: 379 días en incendio frente a 143 en impacto vehicular, y un pago final típicamente 43 % por encima de la valuación inicial del asegurador. Cierra el pronóstico para Santo Domingo, con el país bajo alertas por una vaguada y la temporada ciclónica aún abierta.',
    paginas: paginas('2026-10-28', 6),
  },
  {
    slug: '2026-10-12',
    semana: 42,
    titulo: 'Panamá tembló 161 veces sin un solo fallecido; la IA la usa el 78 % del ajuste y la ha escalado el 4 %',
    fecha: '2026-10-12',
    resumen:
      'Tres frentes sin relación entre sí. En la región manda el sismo del 9 de octubre en Panamá: el USGS lo estimó primero en 8.0 y lo revisó a 7.6, con epicentro en el entorno de Tonosí, y el balance preliminar de Sinaproc al día 10 reporta 27 heridos y ningún fallecido, más de 426 viviendas, 419 centros educativos, 21 instalaciones sanitarias y nueve puentes afectados; colapsaron la Gobernación de Penonomé y el Hotel Dos Continentes, y sufrieron daños la iglesia de San Atanasio, de 1569, y el Museo de la Nacionalidad. El Gobierno declaró estado de emergencia con hasta US$100 millones habilitados. Para el ajuste el rasgo definitorio no es la magnitud sino la secuencia: con al menos 161 réplicas, atribuir cada grieta al evento principal o a una réplica decide si hay uno o varios siniestros y cómo corre el deducible; y una iglesia de 1569 no se valúa a costo de reposición sino de restauración. En el frente global, el 2025 Claims Maturity Assessment de Bain sobre 81 aseguradoras de daños mide una brecha que explica por qué los tiempos de ajuste no bajan: 78 % usa IA generativa de alguna forma, 27 % persigue una transformación integral de siniestros y apenas 4 % la ha escalado en toda la organización; las que rediseñaron el proceso completo reportan 35 % más de productividad. Sedgwick añade que los plazos de entrega de equipos especializados se han más que duplicado en cinco años y que un cuarto de los ajustadores se jubilará para finales de 2027, mientras las ofertas para ajustador junior caen cerca de 50 % desde inicios de 2024. En lo local no hubo movimiento normativo —la Resolución 01-2024 sigue en fase final y la reforma a la Ley 146-02 continúa en consulta sin texto publicado— y la novedad es de gobernanza: COOPSEGUROS, decimotercera por primas al cierre de 2025, declara que va por el top 10 con primas netas de RD$1,282.9 millones y un índice de solvencia que subió de 4.31 a 5.94. El mercado reporta RD$153,733 millones en primas con una penetración de apenas 2 % del PIB frente al 3 % latinoamericano, y Moody’s Local cifra la concentración en 72 % de las primas netas en las cinco mayores sobre 33 competidores.',
    paginas: paginas('2026-10-12', 7),
  },
  {
    slug: '2026-10-05',
    semana: 41,
    titulo: 'El clima cayó al cuarto puesto en el mundo; los ejecutivos dominicanos lo sostienen en el segundo',
    fecha: '2026-10-05',
    resumen:
      'La edición se apoya en el Global Risks Report 2026 del Foro Económico Mundial —21.ª edición— porque contiene una lista dominicana que el mercado local no ha discutido. En el frente global todos los riesgos ambientales perdieron puntaje absoluto de severidad a dos años y los eventos climáticos extremos bajaron del segundo al cuarto lugar, desplazados por la confrontación geoeconómica; el propio informe advierte que la asegurabilidad de los fallos de infraestructura crítica podría deteriorarse y que una porción mayor de la carga de recuperación recaerá sobre individuos y organizaciones. América Latina y el Caribe aportan 9.8 % del panel de 1,302 expertos, y en la Encuesta de Opinión Ejecutiva los líderes empresariales dominicanos colocan los eventos climáticos extremos en el segundo puesto de las mayores amenazas al país a dos años, con la deuda en el tercero: el clima aparece en solo tres de las quince listas latinoamericanas. En lo local, el instrumento que el informe recomienda ya tiene un piloto vivo: el seguro paramétrico para hogares del programa Supérate cubre a 3,030 familias de Puerto Plata y Santo Domingo Norte sobre una meta de 10,000, con financiamiento internacional al 100 % y participación de la Superintendencia de Seguros y Seguros Reservas, y se plantea como base de una futura regulación nacional.',
    paginas: paginas('2026-10-05', 7),
  },
  {
    slug: '2026-09-21',
    semana: 39,
    titulo: 'Cuatro mil autorizaciones falsas y un colateral que nunca existió',
    fecha: '2026-09-21',
    resumen:
      'Dos de los tres frentes de la semana comparten un mismo hecho: el papel que sostenía la operación era falso. El caso Vesttoo produjo su primera condena penal, mientras Swiss Re Institute puso número a la cola que el mercado no termina de medir: un huracán categoría 5 sobre Miami o Tampa podría costar más de US$300,000 millones asegurados. En República Dominicana, la Pepca depositó la fase 2.0-A del caso Senasa: 4,363 autorizaciones médicas que, según la acusación, nunca correspondieron a un servicio prestado. Y el costo de asegurar mercancías transportadas cayó 17.5 % interanual en la región, sin que el riesgo de fondo se haya movido.',
    paginas: paginas('2026-09-21', 7),
  },
  {
    slug: '2026-09-11',
    semana: 37,
    titulo: 'El agua que no llega, la tierra que se movió y un atacante que no era humano',
    fecha: '2026-09-11',
    resumen:
      'En Montecarlo, el 68º Rendez-Vous cerró con la idea de que el precio de propiedad ya tocó suelo y que lo que seguirá cediendo es el clausulado. Colombia llegó al mes del terremoto de magnitud 7.4 con 331 fallecidos y más de 238,000 viviendas afectadas. En República Dominicana no llega el huracán, pero tampoco la lluvia: las presas están al 59 % y el déficit cae sobre los meses que aportan un tercio del agua del año. Cierra un anexo de ciberriesgo con el caso Hugging Face, la primera intrusión documentada ejecutada por un enjambre de agentes de IA.',
    paginas: paginas('2026-09-11', 8),
  },
  {
    slug: '2026-09-04',
    semana: 36,
    titulo: '800,000 millones de dólares: el reaseguro llega a Montecarlo con más capital que nunca',
    fecha: '2026-09-04',
    resumen:
      'En Montecarlo, Aon situó el capital global de reaseguro en un récord de 800,000 millones de dólares de cara al 1 de enero, mientras Verisk elevaba a 171,000 millones anuales la pérdida catastrófica que la industria debería estar preparada para absorber. En República Dominicana, Humano Seguros puso cifra al costo del ramo de vehículos: RD$100 millones mensuales en indemnizaciones y una siniestralidad de 55 a 56 %. La edición estrena dos apartados: el ranking del sector asegurador dominicano y el balance de medio año de la firma.',
    paginas: paginas('2026-09-04', 11),
  },
  {
    slug: '2026-08-28',
    semana: 35,
    titulo: 'El Súper Niño: el océano más caliente desde que hay registros',
    fecha: '2026-08-28',
    resumen:
      'Edición monográfica. La NOAA da más de nueve probabilidades sobre diez de que El Niño alcance categoría muy fuerte entre otoño e invierno. Para República Dominicana la traducción es sencilla: menos huracán y más falta de agua. Para el ajuste, cambia el tipo de siniestro —del daño por viento al daño por sequía, calor y paralización.',
    paginas: paginas('2026-08-28', 7),
  },
  {
    slug: '2026-08-21',
    semana: 34,
    titulo: '3.8 millones de motocicletas, siete de cada diez víctimas: la brecha dominicana que termina en el ajuste',
    fecha: '2026-08-21',
    resumen:
      'El mercado blando dejó de ser previsión y pasó a ser gestión: AM Best confirma apetito por catástrofe pese a caídas de precio de hasta 5.5 % en las renovaciones de julio, y la consolidación se acelera. En República Dominicana, Cadoar pone número a la brecha de protección: 3,846,694 motocicletas —el 57.9 % del parque— frente a una penetración del seguro del 1.9 % del PIB.',
    paginas: paginas('2026-08-21', 7),
  },
  {
    slug: '2026-08-14',
    semana: 33,
    titulo: 'Colombia: 2.2 millones de pólizas de terremoto para un sismo que no se puede tarifar todavía',
    fecha: '2026-08-14',
    resumen:
      'El sismo de magnitud 7,4 del 10 de agosto en San José del Palmar deja a la industria con un dato inédito para la región y una incógnita abierta: ningún modelador ni bróker ha publicado todavía una estimación formal de pérdida asegurada. En el frente global, el primer semestre desmiente la narrativa del año tranquilo. En República Dominicana, la siniestralidad de vehículos escaló a 65.42 % al cierre de mayo.',
    paginas: paginas('2026-08-14', 7),
  },
  {
    slug: '2026-08-07',
    semana: 32,
    titulo: 'La factura venezolana: cuando el reaseguro sobra y la cobertura falta',
    fecha: '2026-08-07',
    resumen:
      'El doblete sísmico de Venezuela se consolida como la mayor lección de la región en una década: pérdidas totales cercanas a US$30,000 millones con menos de US$1,000 millones asegurados. Mientras tanto, el mercado global vive la paradoja contraria: capital sobrante y bonos catastróficos en máximos históricos. En República Dominicana, la Resolución 01-2024 entra en fase final de implementación.',
    paginas: paginas('2026-08-07', 7),
  },
]

export const hayInformes = informes.length > 0

/* Del mas reciente al mas antiguo, sin depender de que se hayan escrito en
   orden en el array. */
export const informesOrdenados = [...informes].sort((a, b) => b.fecha.localeCompare(a.fecha))

export const informePorSlug = Object.fromEntries(informes.map((i) => [i.slug, i]))

/* La portada es siempre la primera pagina. */
export const portadaDe = (informe) => informe.paginas[0]

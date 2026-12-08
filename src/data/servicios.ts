export interface ServicioFAQ {
	q: string;
	a: string;
}

export interface Servicio {
	slug: string;
	tema: string;
	nombre: string;
	shortName: string;
	title: string;
	metaDescription: string;
	h1: string;
	subtitle: string;
	coberturas: string[];
	requisitos: string[];
	faqs: ServicioFAQ[];
	whatsappText: string;
	relatedSlugs: string[];
}

export const servicios: Servicio[] = [
	{
		slug: "automotor",
		tema: "auto",
		nombre: "Seguro Automotor",
		shortName: "Auto",
		title: "Seguro de Auto en CABA y GBA | Silbert Seguros",
		metaDescription:
			"Cotizá tu seguro automotor en CABA y GBA con asesoramiento en Belgrano. Terceros completo, todo riesgo, granizo y auxilio 24hs en las mejores aseguradoras.",
		h1: "Seguro Automotor en CABA y GBA",
		subtitle:
			"Comparamos pólizas de terceros completos y todo riesgo entre las principales compañías para que manejes tranquilo por Capital y Gran Buenos Aires.",
		coberturas: [
			"Responsabilidad civil obligatoria frente a terceros transportados y no transportados.",
			"Terceros completo: robo/hurto total o parcial, incendio y destrucción total.",
			"Todo riesgo con franquicia fija o variable, ideal para autos nuevos y seminuevos.",
			"Adicionales clave en CABA y GBA: granizo, cristales, cerraduras y reposición de ruedas.",
			"Servicio de grúa, auxilio mecánico 24hs y asistencia en viaje en países limítrofes.",
		],
		requisitos: [
			"Marca, modelo, versión exacta y año del vehículo.",
			"Código postal de guarda habitual (CABA o localidad del GBA).",
			"Uso del vehículo (particular o comercial) y si posee GNC.",
			"DNI del titular y cédula verde o título para emitir la póliza.",
		],
		faqs: [
			{
				q: "¿Qué cobertura conviene para un auto en CABA y GBA?",
				a: "Para vehículos con más de 10 años suele convenir Terceros Completo con granizo, cristales y ruedas. Para autos de menor antigüedad o alta gama, Todo Riesgo con franquicia reduce mucho el costo ante choques propios.",
			},
			{
				q: "¿La póliza cubre robo de neumáticos, cristales y granizo?",
				a: "Sí, la mayoría de los planes de Terceros Completo y Todo Riesgo incluyen cobertura de cristales laterales, parabrisas, luneta, cerraduras, granizo y reposición de cubiertas sin desgaste según la compañía.",
			},
			{
				q: "¿Cuánto demora la emisión y cuándo empieza a regir el seguro?",
				a: "Una vez aprobada la cotización y realizada la inspección digital (fotos desde el celular), la póliza se emite en el día y te enviamos la tarjeta de circulación vigente por WhatsApp o email.",
			},
			{
				q: "¿Qué hacen ustedes si tengo un choque o me roban el auto?",
				a: "No llamás a un call center anónimo: te acompañamos en la denuncia administrativa, la presentación ante la compañía y el seguimiento hasta el cobro o reparación.",
			},
		],
		whatsappText:
			"Hola, quiero cotizar un Seguro Automotor en CABA/GBA. Les paso marca, modelo y año de mi auto.",
		relatedSlugs: ["motos", "hogar", "accidentes-personales"],
	},
	{
		slug: "hogar",
		tema: "hogar",
		nombre: "Seguro de Hogar y Combinado Familiar",
		shortName: "Hogar",
		title: "Seguro de Hogar en CABA y GBA | Silbert Seguros",
		metaDescription:
			"Protegé tu casa o departamento en Buenos Aires con un combinado familiar. Incendio, robo, electrodomésticos, cristales y responsabilidad civil privada.",
		h1: "Seguro de Hogar y Combinado Familiar en Buenos Aires",
		subtitle:
			"Resguardá tu vivienda —propia o alquilada— y tus bienes ante incendios, robos, daños por agua y accidentes domésticos con asesoramiento directo en Belgrano.",
		coberturas: [
			"Incendio de edificio (requerido en muchos contratos de alquiler) y de contenido.",
			"Robo y hurto de mobiliario, notebooks, TV, electrodomésticos y objetos personales.",
			"Daños por agua, filtraciones, rotura de cañerías y granizo en techos o aberturas.",
			"Electrodomésticos y electrónica protegidos ante variaciones de tensión eléctrica.",
			"Responsabilidad civil linderos (daños a vecinos) y hechos privados de la familia.",
		],
		requisitos: [
			"Tipo de vivienda (casa o departamento) y piso si corresponde.",
			"Localidad y código postal en CABA o GBA.",
			"Superficie aproximada en metros cuadrados y cantidad de ambientes.",
			"Detalle si necesitás cláusula especial para contrato de alquiler.",
		],
		faqs: [
			{
				q: "¿Puedo contratar seguro de hogar si alquilo un departamento?",
				a: "Sí. De hecho, muchos propietarios exigen póliza de incendio y responsabilidad civil hacia linderos. Además podés asegurar tus propios muebles y tecnología.",
			},
			{
				q: "¿Cubre notebooks, celulares o bicicletas fuera de casa?",
				a: "Muchos planes de combinado familiar permiten sumar cobertura de todo riesgo en vía pública para notebooks, cámaras o bicicletas dentro de la República Argentina.",
			},
			{
				q: "¿Incluye asistencia domiciliaria de urgencia?",
				a: "Sí, las principales compañías incluyen plomería, cerrajería, electricidad y cristalería de emergencia las 24 horas en CABA y GBA.",
			},
		],
		whatsappText:
			"Hola, quiero cotizar un Seguro de Hogar / Combinado Familiar en Buenos Aires.",
		relatedSlugs: ["caucion-alquiler", "vida", "automotor"],
	},
	{
		slug: "motos",
		tema: "motos",
		nombre: "Seguro de Motos",
		shortName: "Moto",
		title: "Seguro de Motos en CABA y GBA | Silbert Seguros",
		metaDescription:
			"Cotizá el seguro para tu moto en CABA y GBA. Responsabilidad civil obligatoria y cobertura contra robo total, hurto e incendio con auxilio mecánico.",
		h1: "Seguro de Motos en CABA y GBA",
		subtitle:
			"Asegurá tu moto o scooter para circular cubierto ante terceros, robo total e incendio en Capital Federal y Gran Buenos Aires.",
		coberturas: [
			"Responsabilidad civil obligatoria para circular en toda la Argentina.",
			"Robo y hurto total de la unidad, además de incendio total.",
			"Destrucción total por accidente en planes completos.",
			"Auxilio mecánico y traslado por grúa las 24 horas según cilindrada y plan.",
			"Cobertura para uso particular o traslados diarios en ciudad.",
		],
		requisitos: [
			"Marca, modelo, cilindrada (cc) y año de la moto.",
			"Zona o código postal de guarda habitual (CABA / GBA).",
			"Uso declarado (particular o mensajería/delivery).",
			"DNI del titular y cédula de identificación del motovehículo.",
		],
		faqs: [
			{
				q: "¿Qué seguro necesito como mínimo para circular con mi moto?",
				a: "La ley exige al menos Responsabilidad Civil vigente. Sin embargo, en CABA y GBA recomendamos sumar Robo Total por la alta exposición del parque motovehicular.",
			},
			{
				q: "¿Aseguran motos de baja cilindrada y scooters?",
				a: "Sí, trabajamos con aseguradoras líderes en motovehículos (como ATM Seguros, Allianz y Mercantil Andina) desde 110cc hasta alta cilindrada.",
			},
			{
				q: "¿Cuándo recibo la póliza y la credencial digital?",
				a: "Una vez enviada la documentación y las fotos requeridas, emitimos en el día para que puedas llevar el comprobante digital en el celular.",
			},
		],
		whatsappText:
			"Hola, quiero cotizar un Seguro de Moto en CABA/GBA. Les paso marca, cilindrada y año.",
		relatedSlugs: ["automotor", "accidentes-personales", "vida"],
	},
	{
		slug: "caucion-alquiler",
		tema: "caucion",
		nombre: "Seguro de Caución para Alquiler",
		shortName: "Caución Alquiler",
		title: "Seguro de Caución para Alquiler en CABA | Silbert Seguros",
		metaDescription:
			"Obtené tu garantía de caución para alquilar vivienda en CABA y GBA sin garante propietario. Aprobación rápida, respaldo de aseguradoras líderes.",
		h1: "Seguro de Caución para Alquiler en CABA y GBA",
		subtitle:
			"Alquilá tu próximo departamento o casa sin necesidad de presentar garantía propietaria en Capital Federal, con respaldo de aseguradoras de primera línea.",
		coberturas: [
			"Garantía de pago mensual del alquiler durante todo el contrato.",
			"Cobertura de expensas ordinarias y servicios pactados en póliza.",
			"Depósito en garantía y sustitución de garante propietario ante inmobiliarias.",
			"Posibilidad de cubrir ocupación indebida hasta la restitución del inmueble.",
		],
		requisitos: [
			"DNI del inquilino y recibos de sueldo o certificación de ingresos / monotributo.",
			"Valor mensual del alquiler, monto de expensas y duración del contrato.",
			"Borrador o condiciones básicas del contrato de locación.",
			"Posibilidad de sumar co-solicitantes para mejorar la relación cuota-ingreso.",
		],
		faqs: [
			{
				q: "¿Las inmobiliarias de CABA aceptan seguro de caución?",
				a: "Sí, la Ley de Alquileres vigente en CABA y las prácticas del mercado inmobiliario aceptan pólizas de caución emitidas por aseguradoras habilitadas por la SSN, especialmente de marcas reconocidas.",
			},
			{
				q: "¿Cuánto tarda en aprobarse la garantía de alquiler?",
				a: "Con la documentación de ingresos completa, la pre-aprobación suele resolverse en 24 a 48 horas hábiles para que no pierdas la reserva de la propiedad.",
			},
			{
				q: "¿También hacen caución para alquiler comercial o contratos?",
				a: "Sí, emitimos cauciones tanto para vivienda particular como para locales comerciales, oficinas y garantías contractuales.",
			},
		],
		whatsappText:
			"Hola, quiero consultar por un Seguro de Caución para Alquiler en CABA/GBA.",
		relatedSlugs: ["hogar", "vida", "accidentes-personales"],
	},
	{
		slug: "vida",
		tema: "vida",
		nombre: "Seguro de Vida y Retiro",
		shortName: "Vida",
		title: "Seguro de Vida y Retiro en Buenos Aires | Silbert Seguros",
		metaDescription:
			"Protegé el futuro económico de tu familia con un seguro de vida o plan de retiro en CABA y GBA. Coberturas flexibles en pesos o dólares.",
		h1: "Seguro de Vida y Retiro en CABA y GBA",
		subtitle:
			"Asegurá la estabilidad financiera de quienes dependen de vos y planificá un fondo de retiro a medida con asesoramiento profesional y confidencial.",
		coberturas: [
			"Indemnización por fallecimiento para proteger ingresos familiares y educación.",
			"Invalidez total y permanente por accidente o enfermedad.",
			"Adicionales por enfermedades graves y trasplantes según plan elegido.",
			"Opciones de seguro de vida con ahorro y retiro programado en distintas monedas.",
		],
		requisitos: [
			"Edad del titular y actividad laboral o profesional.",
			"Capital asegurado deseado y horizonte temporal del plan.",
			"Declaración jurada de salud simple según el monto de cobertura.",
			"Designación de beneficiarios (modificables en cualquier momento).",
		],
		faqs: [
			{
				q: "¿El seguro de vida es caro o solo para patrimonios grandes?",
				a: "No. Un seguro de vida temporario puro tiene un costo mensual muy accesible y garantiza un respaldo inmediato para la familia ante cualquier imprevisto.",
			},
			{
				q: "¿Puedo deducir el seguro de vida o retiro del Impuesto a las Ganancias?",
				a: "Sí, la normativa argentina permite deducir primas de seguros de vida y planes de retiro hasta el tope anual vigente establecido por ARCA (ex AFIP).",
			},
			{
				q: "¿Los beneficiarios cobran rápido y fuera de sucesión?",
				a: "Sí, el capital asegurado se abona directamente a los beneficiarios designados sin integrar el acervo sucesorio ni quedar bloqueado en trámites judiciales.",
			},
		],
		whatsappText:
			"Hola, quiero asesoramiento por un Seguro de Vida o Plan de Retiro.",
		relatedSlugs: ["accidentes-personales", "hogar", "caucion-alquiler"],
	},
	{
		slug: "accidentes-personales",
		tema: "ap",
		nombre: "Seguro de Accidentes Personales",
		shortName: "Accidentes Personales",
		title: "Seguro de Accidentes Personales en CABA y GBA | Silbert Seguros",
		metaDescription:
			"Seguro de Accidentes Personales para monotributistas, autónomos y profesionales en CABA y GBA. Emisión rápida con cláusula de no repetición.",
		h1: "Seguro de Accidentes Personales (AP) en CABA y GBA",
		subtitle:
			"Cobertura indispensable para trabajadores independientes, monotributistas, técnicos y deportistas que necesitan respaldo médico e indemnizatorio en el día.",
		coberturas: [
			"Muerte e invalidez total o parcial permanente a causa de accidente.",
			"Asistencia médico-farmacéutica (AMF) por reintegro o prestación directa.",
			"Renta diaria por internación o incapacidad temporaria según plan.",
			"Cobertura laboral e in itinere o alcance las 24 horas en todo el mundo.",
			"Emisión inmediata de certificados con cláusula de no repetición para consorcios, barrios privados o empresas.",
		],
		requisitos: [
			"Nombre completo, CUIL/DNI y fecha de nacimiento.",
			"Actividad o tarea específica a desarrollar (trabajo en altura o estándar).",
			"CUIT y razón social de terceros si necesitás cláusula de no repetición.",
			"Vigencia requerida (mensual, anual o por evento/obra puntual).",
		],
		faqs: [
			{
				q: "¿Cuánto tarda en salir el certificado para ingresar a trabajar a un consorcio o empresa?",
				a: "La emisión es en el día. Te enviamos la póliza y el certificado de cobertura con la cláusula de no repetición listos para presentar en portería o RRHH.",
			},
			{
				q: "¿Un monotributista necesita AP si ya tiene obra social?",
				a: "Sí, porque las empresas, countries y consorcios exigen una póliza de Accidentes Personales vigente para habilitar el ingreso y deslindar responsabilidad laboral.",
			},
			{
				q: "¿Puedo contratar cobertura por pocos días o por un trabajo puntual?",
				a: "Sí, disponemos de pólizas por evento o período corto además de planes mensuales renovables.",
			},
		],
		whatsappText:
			"Hola, necesito cotizar o emitir un Seguro de Accidentes Personales (AP).",
		relatedSlugs: ["motos", "vida", "automotor"],
	},
];

export function getServicioBySlug(slug: string): Servicio | undefined {
	return servicios.find((s) => s.slug === slug);
}

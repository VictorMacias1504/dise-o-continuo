export const contactData = {
  kicker: "Canales de atención",
  title: "Contáctanos",
  subtitle: "¿Tienes dudas sobre publicaciones, revistas científicas o asesorías? Escríbenos.",
  phone: "(+57) 605 336 2200",
  phoneHref: "tel:+576053362200",
  phoneDescription: "Línea de atención editorial y soporte a investigadores. Lunes a viernes de 8:00 a.m. a 5:00 p.m.",
  email: "editorial@cuc.edu.co",
  emailDescription: "Envíanos tus propuestas editoriales, consultas sobre indexación o solicitudes institucionales.",
  mapUrl: "https://www.google.com/maps?q=Universidad+de+la+Costa+Barranquilla&output=embed",
  services: [
    { value: "revistas", label: "Gestión de revistas científicas" },
    { value: "publicacion", label: "Publicación y edición de contenidos" },
    { value: "metricas", label: "Asesoría y métricas científicas" },
    { value: "otro", label: "Consulta general" },
  ],
};

export function contactEmailDraft(fields: { name: string; phone: string; email: string; service: string; message: string }) {
  const service = contactData.services.find((option) => option.value === fields.service)?.label ?? fields.service;
  const body = `Nombre: ${fields.name}\nTeléfono: ${fields.phone}\nCorreo: ${fields.email}\nServicio: ${service}\n\n${fields.message}\n\nAutorizo el tratamiento de mis datos según la Ley 1581 de 2012.`;
  return `mailto:${contactData.email}?subject=${encodeURIComponent(`Consulta editorial: ${service}`)}&body=${encodeURIComponent(body)}`;
}
// Odontología general
const generalServices = [
  {
    id: 'consultations',
    icon: 'mdi:clipboard-text-outline',
    title: 'Consultas y valoraciones',
    description: 'Revisión completa de tu salud bucal para detectar a tiempo cualquier problema.',
  },
  {
    id: 'diagnosis',
    icon: 'mdi:file-document-edit-outline',
    title: 'Diagnóstico y planificación',
    description: 'Evaluamos tu caso y diseñamos un plan de tratamiento adecuado a tus necesidades.',
  },
  {
    id: 'restorations',
    icon: 'mdi:tooth-outline',
    title: 'Restauraciones con resina',
    description: 'Reparamos dientes dañados por caries o fracturas con resultados estéticos y naturales.',
  },
  {
    id: 'extractions',
    icon: 'mdi:tooth',
    title: 'Extracciones dentales',
    description: 'Extracciones seguras y cuidadosas cuando una pieza no puede conservarse.',
  },
  {
    id: 'cleaning',
    icon: 'mdi:toothbrush-paste',
    title: 'Limpieza y profilaxis',
    description: 'Eliminamos placa y sarro para prevenir caries y enfermedades de las encías.',
  },
]

// Tratamientos especializados
const specializedServices = [
  {
    id: 'endodontics',
    icon: 'mdi:medical-bag',
    title: 'Endodoncia',
    description: 'Tratamiento de conductos para salvar dientes con daño profundo o infección.',
  },
  {
    id: 'periodontics',
    icon: 'mdi:heart-pulse',
    title: 'Periodoncia',
    description: 'Prevención y tratamiento de enfermedades de las encías.',
  },
  {
    id: 'orthodontics',
    icon: 'mdi:emoticon-happy-outline',
    title: 'Ortodoncia',
    description: 'Brackets y corrección de la posición dental para una sonrisa alineada.',
  },
  {
    id: 'prosthetics',
    icon: 'mdi:puzzle-outline',
    title: 'Prótesis dentales',
    description: 'Recupera la función y la estética de tu sonrisa reemplazando piezas perdidas.',
  },
  {
    id: 'pediatric',
    icon: 'mdi:baby-face-outline',
    title: 'Odontopediatría',
    description: 'Atención dental especializada y amigable para niñas y niños.',
  },
  {
    id: 'implants',
    icon: 'mdi:screw-flat-top',
    title: 'Implantología dental',
    description: 'Implantes para reemplazar dientes perdidos con resultados duraderos.',
  },
]

// El operador ... ("spread") une los dos arrays en uno solo
export const services = [...generalServices, ...specializedServices]

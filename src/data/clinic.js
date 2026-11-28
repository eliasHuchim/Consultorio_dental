// WhatsApp: código de país (52 = México) + número, SOLO dígitos
const WHATSAPP_NUMBER = '529844320084'
const WHATSAPP_MESSAGE =
  'Hola, me gustaría agendar una valoración en Dent-All Consultorio Dental. ¿Qué horarios tienen disponibles?'

export const clinicInfo = {
  name: 'Dent-All Consultorio Dental',
  slogan: 'Tu salud bucal, nuestra prioridad.',
  description:
    'Atención odontológica profesional, personalizada y de calidad en Cozumel, Quintana Roo.',
  doctor: {
    name: 'Roger René Chacón Mahla',
    profession: 'Cirujano Dentista',
    university: 'Universidad Autónoma de Yucatán (UADY)',
    license: '11908466',
  },
  address:
    'Calle 100 entre 3 y Adolfo Rosado Salas, Col. Chen Tuk, Cozumel, Quintana Roo, México.',
  phone: '+52 984 432 0084',
  email: 'consultoriodentallcozumel@gmail.com',
  schedule: [
    'Lunes a viernes: 10:00 a. m. – 2:00 p. m. y 4:00 p. m. – 8:00 p. m.',
    'Sábados: 10:00 a. m. – 6:00 p. m.',
    'Domingos: cerrado',
  ],
}

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

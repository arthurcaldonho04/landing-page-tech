declare const __HAS_RESUME__: boolean

/** ID do formulário no Formspree (o trecho final de https://formspree.io/f/XXXX).
 *  Enquanto estiver vazio, o formulário abre o programa de e-mail do visitante. */
export const FORMSPREE_ID = ''

export const HAS_RESUME = __HAS_RESUME__
export const RESUME_URL = '/curriculo.pdf'
export const EMAIL = 'arthurcaldonho@gmail.com'

export const SOCIAL = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/arthur-ronchetti-caldonho-14398839b/' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/arthurcaldonho04' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/arthur_rc05/' },
] as const

export const CLAREIA_SITE = 'https://clareiapage.vercel.app'
export const CLAREIA_CODE = 'https://github.com/arthurcaldonho04/Clareia_Landing-Page'

export const SECTIONS = ['sobre', 'competencias', 'projetos', 'certificados', 'experiencia', 'contato'] as const
export type SectionId = (typeof SECTIONS)[number]

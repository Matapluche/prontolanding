import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Explora',
      links: [
        {
          text: 'Características',
          href: getPermalink('/#features'),
        },
        {
          text: 'App',
          href: getPermalink('/app'),
        },
        {
          text: 'Sobre nosotros',
          href: getPermalink('/about'),
        },
        {
          text: 'Contacto',
          href: getPermalink('/contact'),
        },
      ],
    },
  ],
  actions: [{ text: 'Solicitar cupo', href: '#solicitar-acceso' }],
};

export const footerData = {
  secondaryLinks: [
    { text: 'Política de privacidad', href: getPermalink('/privacy') },
    { text: 'Términos y condiciones', href: getPermalink('/terms') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
  ],
  footNote: `
    Todos los derechos reservados.
  `,
};

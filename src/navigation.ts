import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Plantillas',
      links: [
        {
          text: 'SaaS',
          href: getPermalink('/homes/saas'),
        },
        {
          text: 'App móvil',
          href: getPermalink('/homes/mobile-app'),
        },
        {
          text: 'Personal',
          href: getPermalink('/homes/personal'),
        },
      ],
    },
    {
      text: 'Páginas',
      links: [
        {
          text: 'Características',
          href: getPermalink('/#features'),
        },
        {
          text: 'Servicios',
          href: getPermalink('/services'),
        },
        {
          text: 'Precios',
          href: getPermalink('/pricing'),
        },
        {
          text: 'Sobre nosotros',
          href: getPermalink('/about'),
        },
        {
          text: 'Contacto',
          href: getPermalink('/contact'),
        },
        {
          text: 'Términos',
          href: getPermalink('/terms'),
        },
        {
          text: 'Política de privacidad',
          href: getPermalink('/privacy'),
        },
      ],
    },
  ],
  actions: [{ text: 'Solicitar cupo', href: '#solicitar-acceso' }],
};

export const footerData = {
  links: [
    {
      title: 'Producto',
      links: [
        { text: 'Características', href: '#' },
        { text: 'Seguridad', href: '#' },
        { text: 'Equipo', href: '#' },
        { text: 'Empresas', href: '#' },
        { text: 'Casos de éxito', href: '#' },
        { text: 'Precios', href: getPermalink('/pricing') },
        { text: 'Recursos', href: '#' },
      ],
    },
    {
      title: 'Plataforma',
      links: [
        { text: 'API para desarrolladores', href: '#' },
        { text: 'Socios', href: '#' },
        { text: 'Atom', href: '#' },
        { text: 'Electron', href: '#' },
        { text: 'Aplicación de escritorio', href: '#' },
      ],
    },
    {
      title: 'Soporte',
      links: [
        { text: 'Documentación', href: '#' },
        { text: 'Foro de la comunidad', href: '#' },
        { text: 'Servicios profesionales', href: '#' },
        { text: 'Habilidades', href: '#' },
        { text: 'Estado del servicio', href: '#' },
      ],
    },
    {
      title: 'Compañía',
      links: [
        { text: 'Sobre nosotros', href: getPermalink('/about') },
        { text: 'Empleos', href: '#' },
        { text: 'Prensa', href: '#' },
        { text: 'Inclusión', href: '#' },
        { text: 'Impacto social', href: '#' },
        { text: 'Tienda', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Términos', href: getPermalink('/terms') },
    { text: 'Política de privacidad', href: getPermalink('/privacy') },
    { text: 'Solicitar cupo para mi negocio', href: getPermalink('/#solicitar-acceso') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/arthelokyo' },
  ],
  footNote: `
    Todos los derechos reservados.
  `,
};

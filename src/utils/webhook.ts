// Webhooks de n8n: reciben los datos de los formularios y responden { "isSucess": "true" } si todo sale bien.
// Puedes sobreescribirlos con las variables de entorno en un archivo .env:
//   PUBLIC_N8N_WEBHOOK_URL        → solicitud de cupo (landing)
//   PUBLIC_N8N_WEBHOOK_CONTACT_URL → contacto

// Formulario "Solicitud de acceso / cupo" (sección #solicitar-acceso)
export const WEBHOOK_URL =
  import.meta.env.PUBLIC_N8N_WEBHOOK_URL ?? 'https://vmi3293433.contaboserver.net/webhook/pronto-landing-request';

// Formulario de contacto (vista /contact)
export const CONTACT_WEBHOOK_URL =
  import.meta.env.PUBLIC_N8N_WEBHOOK_CONTACT_URL ??
  'https://vmi3293433.contaboserver.net/webhook/pronto-landing-message';

// Transactional email through Resend.
export interface MailConfig {
  apiKey: string;
  from: string;
  url: string;
}

export interface Mail {
  to: string;
  subject: string;
  text: string;
}

/** Null until the site owner has added the Resend key. */
export function mailConfig(env: Record<string, unknown> | undefined): MailConfig | null {
  const read = (key: string): string => (typeof env?.[key] === 'string' ? (env[key] as string).trim() : '');
  const apiKey = read('RESEND_API_KEY');
  if (!apiKey) return null;
  return {
    apiKey,
    from: read('MAIL_FROM') || 'Sawasdee Companion <noreply@arkadya.tech>',
    url: read('RESEND_URL') || 'https://api.resend.com/emails'
  };
}

export async function sendMail(config: MailConfig, mail: Mail): Promise<void> {
  const response = await fetch(config.url, {
    method: 'POST',
    headers: { authorization: `Bearer ${config.apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: config.from, to: [mail.to], subject: mail.subject, text: mail.text })
  });
  // Only the status is logged: the reply can repeat the address.
  if (!response.ok) console.error(`mail not sent: ${response.status}`);
}

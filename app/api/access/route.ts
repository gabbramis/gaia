import * as nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const platformNames = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
  'google-ads': 'Google Ads',
} as const;

type PlatformId = keyof typeof platformNames;
type AccessEntry = { platform: PlatformId; username: string; password: string };

function isEntry(value: unknown): value is AccessEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.platform === 'string'
    && Object.hasOwn(platformNames, entry.platform)
    && typeof entry.username === 'string'
    && entry.username.trim().length > 0
    && entry.username.length <= 200
    && typeof entry.password === 'string'
    && entry.password.length > 0
    && entry.password.length <= 500;
}

export async function POST(request: Request) {
  const responseHeaders = { 'Cache-Control': 'no-store' };
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ ok: false, error: 'Solicitud no permitida.' }, { status: 403, headers: responseHeaders });
  }

  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ ok: false, error: 'Formato no válido.' }, { status: 415, headers: responseHeaders });
  }

  const mailHost = process.env.MAIL_HOST;
  const mailUser = process.env.MAIL_USER;
  const mailPass = process.env.MAIL_PASS;
  const mailTo = process.env.ACCESS_MAIL_TO || mailUser;
  if (!mailHost || !mailUser || !mailPass || !mailTo) {
    return Response.json({ ok: false, error: 'El envío no está disponible en este momento.' }, { status: 503, headers: responseHeaders });
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return Response.json({ ok: false, error: 'La solicitud es demasiado grande.' }, { status: 413, headers: responseHeaders });
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: 'Datos no válidos.' }, { status: 400, headers: responseHeaders });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ ok: false, error: 'Datos no válidos.' }, { status: 400, headers: responseHeaders });
  }

  const payload = body as Record<string, unknown>;
  const clientName = typeof payload.clientName === 'string' ? payload.clientName.trim() : '';
  const entries = payload.entries;
  if (!clientName || clientName.length > 120 || !Array.isArray(entries) || entries.length < 1 || entries.length > 5 || !entries.every(isEntry) || new Set(entries.map((entry: AccessEntry) => entry.platform)).size !== entries.length) {
    return Response.json({ ok: false, error: 'Completá el nombre y al menos un acceso.' }, { status: 400, headers: responseHeaders });
  }

  const lines = [
    'Nueva solicitud de Gaia Access',
    `Cliente: ${clientName}`,
    '',
    ...entries.flatMap((entry: AccessEntry) => [
      platformNames[entry.platform],
      `Usuario o correo: ${entry.username}`,
      `Contraseña: ${entry.password}`,
      '',
    ]),
  ];

  try {
    const transporter = nodemailer.createTransport({
      host: mailHost,
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: mailUser, pass: mailPass },
    });
    const delivery = await transporter.sendMail({
      from: `"Gaia Access" <${mailUser}>`,
      to: mailTo,
      subject: `Gaia Access — ${clientName.replace(/[\r\n]/g, ' ')}`,
      text: lines.join('\n'),
    });
    if (!delivery.accepted.some((address) => (typeof address === 'string' ? address : address.address).toLowerCase() === mailTo.toLowerCase())) {
      throw new Error('SMTP recipient was not accepted');
    }
    return Response.json({ ok: true }, { headers: responseHeaders });
  } catch {
    // Never log the request or SMTP error: either may contain credentials.
    return Response.json({ ok: false, error: 'No pudimos enviar los accesos. Intentá de nuevo.' }, { status: 502, headers: responseHeaders });
  }
}

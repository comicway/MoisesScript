import nodemailer from 'nodemailer';

// nodemailer requiere el runtime de Node.js (no funciona en Edge)
export const runtime = 'nodejs';

// Evita que Next.js cachee el handler: cada envío debe ejecutarse
export const dynamic = 'force-dynamic';

const DESTINATARIO = 'moiselias7@gmail.com';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

// Limpia el texto recibido para que nadie inyecte HTML/cabeceras en el correo
const limpiar = (valor = '') =>
    String(valor).replace(/[<>]/g, '').replace(/[\r\n]+/g, ' ').trim().slice(0, 2000);

const esEmailValido = (email) =>
    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(String(email));

export async function POST(request) {
    // 1. Leer y validar el cuerpo de la petición
    let datos;
    try {
        datos = await request.json();
    } catch {
        return Response.json({ error: 'Petición inválida.' }, { status: 400 });
    }

    const nombre = limpiar(datos?.nombre);
    const telefono = limpiar(datos?.telefono);
    const email = limpiar(datos?.email);
    const about = limpiar(datos?.about);

    if (!nombre || !telefono || !email) {
        return Response.json(
            { error: 'Nombre, teléfono y email son obligatorios.' },
            { status: 400 }
        );
    }

    if (!esEmailValido(email)) {
        return Response.json({ error: 'El email no es válido.' }, { status: 400 });
    }

    // 2. Validar configuración del servidor
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        console.error('sendEmail: faltan las variables GMAIL_USER / GMAIL_APP_PASSWORD');
        return Response.json(
            { error: 'El servicio de correo no está configurado.' },
            { status: 500 }
        );
    }

    // 3. Enviar el correo
    try {
        await transporter.sendMail({
            from: process.env.GMAIL_USER,   // el remitente debe ser la cuenta autenticada
            to: DESTINATARIO,
            replyTo: email,                 // al responder, se contesta al cliente
            subject: `Nuevo contacto desde la web: ${nombre}`,
            text: [
                `Nombre: ${nombre}`,
                `Teléfono: ${telefono}`,
                `Email: ${email}`,
                `Mensaje: ${about || '(sin mensaje)'}`,
                '',
                `Recibido: ${new Date().toLocaleString('es-CL', { timeZone: 'America/Santiago' })}`,
            ].join('\n'),
        });

        return Response.json({ ok: true, message: 'Email enviado' }, { status: 200 });
    } catch (error) {
        console.error('sendEmail error:', error?.message || error);
        return Response.json(
            { error: 'No se pudo enviar el correo. Inténtalo nuevamente.' },
            { status: 500 }
        );
    }
}

// Cualquier otro método devuelve 405
export async function GET() {
    return Response.json({ error: 'Método no permitido' }, { status: 405 });
}

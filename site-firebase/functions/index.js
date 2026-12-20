const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { defineSecret, defineString } = require("firebase-functions/params");
const nodemailer = require("nodemailer");
const { buildBriefingEmail } = require("./email");

// Configure com:  firebase functions:secrets:set SMTP_PASS
// e os demais valores no arquivo functions/.env (veja .env.example).
const SMTP_PASS = defineSecret("SMTP_PASS");
const SMTP_HOST = defineString("SMTP_HOST", { default: "smtp.gmail.com" });
const SMTP_PORT = defineString("SMTP_PORT", { default: "465" });
const SMTP_USER = defineString("SMTP_USER");
const MAIL_TO = defineString("MAIL_TO");

exports.emailNovoBriefing = onDocumentCreated(
  { document: "briefings/{briefingId}", region: "southamerica-east1", secrets: [SMTP_PASS] },
  async event => {
    const briefing = event.data?.data();
    if (!briefing) return;
    const port = Number(SMTP_PORT.value());
    const transport = nodemailer.createTransport({
      host: SMTP_HOST.value(),
      port,
      secure: port === 465,
      auth: { user: SMTP_USER.value(), pass: SMTP_PASS.value() }
    });
    const mail = buildBriefingEmail(briefing, event.params.briefingId);
    // Nodemailer gera o e-mail em UTF-8 (cabeçalhos codificados, corpo com
    // charset=utf-8). Não converta o texto antes (Buffer/latin1/escape/encodeURI):
    // é isso que produz "NÃ£o", "N=C3=A3o" ou "N%C3%A3o" no e-mail.
    await transport.sendMail({
      from: `"Site Code Base Websites" <${SMTP_USER.value()}>`,
      to: MAIL_TO.value(),
      ...mail
    });
  }
);

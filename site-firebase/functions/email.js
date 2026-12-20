// Monta o e-mail do briefing. Fica separado da função para poder ser testado.
const LABELS = [
  ["DADOS DE CONTATO", [["Nome", "nome"], ["Empresa", "empresa"], ["Celular/WhatsApp", "whatsapp"], ["E-mail", "email"]]],
  ["NEGÓCIO", [["Ramo", "ramo"], ["Região", "regiao"], ["Serviços/produtos", "servicos"], ["Descrição do site", "descricao"], ["Público", "publico"]]],
  ["ESTILO E CONCEITO", [["Estilo", "estilo"], ["Conceito artesanal", "artes"], ["Ideia artística", "conceito"], ["Cores", "cores"], ["Logotipo", "logo"], ["Referências", "referencias"]]],
  ["ESTRUTURA", [["Seções/funções", "secoes"], ["Outras funções", "extras"]]],
  ["MATERIAIS", [["Fotos", "fotos"], ["Domínio/hospedagem", "dominio"], ["Redes sociais", "redes"], ["Horários", "horarios"]]],
  ["DISPONIBILIDADE PARA CONVERSA", [["Datas", "datasDisponiveis"], ["Período", "periodo"], ["Observações", "disponibilidade"]]],
  ["PRAZO E OBSERVAÇÕES", [["Prazo desejado", "prazo"], ["Como conheceu", "origem"], ["Observações", "observacoes"]]]
];

function show(v) {
  if (typeof v === "boolean") return v ? "Sim" : "Não";
  if (Array.isArray(v)) return v.join(", ") || "Não informado";
  return String(v ?? "").trim() || "Não informado";
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function buildBriefingEmail(b, id) {
  const subject = `Novo briefing: ${show(b.empresa)} (${show(b.nome)})`;
  const text = [`Protocolo: ${id}`, ""];
  let html = `<p><strong>Protocolo:</strong> ${escapeHtml(id)}</p>`;
  for (const [title, fields] of LABELS) {
    text.push(title);
    html += `<h3>${escapeHtml(title)}</h3><ul>`;
    for (const [label, key] of fields) {
      const v = show(b[key]);
      text.push(`${label}: ${v}`);
      html += `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(v).replace(/\n/g, "<br>")}</li>`;
    }
    text.push("");
    html += "</ul>";
  }
  return {
    subject,
    text: text.join("\n"),
    // charset explícito no <meta> para clientes que leem só o HTML
    html: `<!doctype html><html><head><meta charset="utf-8"></head><body>${html}</body></html>`,
    replyTo: b.email || undefined
  };
}

module.exports = { buildBriefingEmail };

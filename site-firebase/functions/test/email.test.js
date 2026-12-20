const test = require("node:test");
const assert = require("node:assert");
const { buildBriefingEmail } = require("../email");

test("mantém acentos, ç e emoji no assunto, texto e HTML", () => {
  const m = buildBriefingEmail({ nome: "João", empresa: "Ação & Cia 🚗", regiao: "São José", artes: true, secoes: ["Galeria", "Botão de WhatsApp"], datasDisponiveis: [] }, "abc");
  assert.equal(m.subject, "Novo briefing: Ação & Cia 🚗 (João)");
  assert.match(m.text, /Região: São José/);
  assert.match(m.text, /Conceito artesanal: Sim/);
  assert.match(m.text, /Seções\/funções: Galeria, Botão de WhatsApp/);
  assert.match(m.html, /Ação &amp; Cia 🚗/);
  assert.match(m.html, /<meta charset="utf-8">/);
  assert.doesNotMatch(m.text + m.html, /Ã|Â|%C3|=C3/);
});

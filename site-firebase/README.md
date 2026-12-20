# Code Base Websites

Site institucional, formulário de briefing e área interna da Code Base Websites.

## Arquitetura

- **Firebase Hosting:** publica os arquivos estáticos da pasta `public/`.
- **Firebase Authentication:** autenticação por Conta Google.
- **Cloud Firestore:** armazena briefings, perfis de clientes, convites, propostas e projetos.
- **Firestore Security Rules:** restringe dados administrativos a usuários aprovados.
- **GitHub privado:** mantém o código-fonte e o histórico de alterações.

## Estrutura principal

- `public/index.html`: site público.
- `public/form.html`: briefing; salva no Firestore e também oferece envio pelo WhatsApp.
- `public/login.html`: login Google.
- `public/client.html`: área do cliente com status de aprovação.
- `public/admin.html`: painel de briefings, aprovação de contas e administração de convites.
- `public/firebase-config.js`: configuração pública do app Firebase Web.
- `firestore.rules`: regras de segurança.
- `firebase.json` e `.firebaserc`: configuração de Hosting e projeto Firebase.

## Configuração inicial obrigatória

Leia [FIREBASE_SETUP.md](FIREBASE_SETUP.md) antes de publicar.

**Não libere o painel antes de ativar o Google Authentication, criar o Firestore, publicar as regras e cadastrar manualmente o UID do proprietário na coleção `owners`.**

A configuração Web do Firebase contém uma API key pública. A proteção real dos dados está nas regras do Firestore e na autenticação; nunca adicione chaves privadas de service account ao diretório `public/`.

## Desenvolvimento local

Sirva a pasta `public/` por um servidor HTTP local (não abra os arquivos com `file://`). Exemplo:

```bash
npx http-server public
```

## Deploy manual

Com Firebase CLI instalado e autenticado:

```bash
firebase deploy --only hosting,firestore:rules
```

Para configurar deploy automático por GitHub Actions, consulte a documentação oficial do [Firebase Hosting com GitHub](https://firebase.google.com/docs/hosting/github-integration).

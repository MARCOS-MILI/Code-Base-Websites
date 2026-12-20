# Configuração do Firebase — Code Base Websites

Este guia precisa ser concluído antes do primeiro deploy público.

## 1. Ativar Google Authentication

1. Abra https://console.firebase.google.com/project/code-base-websites/authentication.
2. Clique em **Começar**, se necessário.
3. Abra **Método de login / Sign-in method**.
4. Ative **Google**, selecione o e-mail de suporte e salve.
5. Em **Configurações > Domínios autorizados**, confirme os domínios do Firebase Hosting. Depois de publicar, adicione também qualquer domínio próprio utilizado.

## 2. Criar o Cloud Firestore

1. Abra https://console.firebase.google.com/project/code-base-websites/firestore.
2. Crie o banco de dados Cloud Firestore.
3. Escolha **Modo de produção**.
4. Para manter os dados próximos da equipe no Brasil, selecione `southamerica-east1 (São Paulo)`, se essa localização estiver disponível na criação do banco.
5. Não crie coleções manualmente ainda; as regras e a aplicação criarão os documentos necessários.

## 3. Publicar as regras de segurança

No computador onde o repositório foi clonado, instale Node.js e Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
```

Na pasta raiz do repositório:

```bash
firebase use code-base-websites
firebase deploy --only firestore:rules
```

O arquivo `firestore.rules` estabelece:
- qualquer visitante pode enviar um briefing validado pelo formulário;
- clientes só podem ler seu próprio perfil;
- novos perfis começam como `pending`;
- somente administradores aprovados podem ler briefings e gerenciar o status dos clientes;
- convites administrativos são criados apenas pelo proprietário;
- a coleção `owners` não pode ser alterada pelo navegador.

## 4. Registrar o proprietário inicial (passo manual único)

Não existe promoção automática de usuário a proprietário. A primeira autorização é feita diretamente no Console do Firebase:

1. Faça login em `/login.html` usando a Conta Google que será a proprietária principal.
2. Na primeira entrada, a tela mostrará o UID da conta e informará que está aguardando aprovação. Copie o UID mostrado.
3. Abra Cloud Firestore > Dados.
4. Crie a coleção `owners`.
5. Crie um documento cujo **ID seja exatamente o UID** copiado.
6. Adicione os campos:
   - `email` (string): e-mail da Conta Google proprietária;
   - `role` (string): `owner`.
7. Saia e entre novamente pelo login. Abra `/admin.html`.

Guarde o acesso a essa Conta Google. A coleção `owners` é intencionalmente imutável pelo navegador; futuras alterações devem ser feitas pelo Console ou por processo confiável com Firebase Admin SDK.

## 5. Convidar administradores

Depois de entrar no painel como proprietário:

1. Abra **Equipe e convites**.
2. Digite o e-mail Google do colega.
3. Clique em **Adicionar e-mail**.
4. O colega acessa `/login.html` e entra com a mesma Conta Google do convite.
5. O sistema aceita o convite e cadastra o UID do usuário em `admins`.

Administradores não podem convidar outros administradores, promover proprietários ou alterar as regras de segurança.

## 6. Aprovar clientes

1. O cliente acessa `/login.html` e entra com Google.
2. Um perfil em `users/{uid}` é criado com status `pending`.
3. O proprietário ou um administrador abre a aba **Contas de clientes** no painel.
4. Clique em **Aprovar conta** ou **Bloquear**.

O formulário de briefing é público e não exige login: isso permite que um visitante envie um pedido mesmo antes de criar uma conta. Os briefings ficam na coleção `briefings` e são visíveis somente à equipe administrativa.

## 7. Publicar o site no Firebase Hosting

Na raiz do repositório:

```bash
firebase deploy --only hosting
```

O domínio padrão será algo como `https://code-base-websites.web.app` (confirme a URL exibida após o deploy).

Para deploy automático a partir do GitHub privado, siga o assistente oficial:

```bash
firebase init hosting:github
```

Escolha o repositório privado `codebasewebsites/Code-Base-Websites` e configure a branch de produção (`main`). O assistente cria os workflows e configura o segredo de deploy no GitHub. Revise os workflows antes de mesclar a branch de integração.

## 8. Testes antes de anunciar

- Teste envio de briefing e confirme documento novo em `briefings`.
- Teste login de cliente e confirme que começa como `pending`.
- Teste que uma conta comum não abre `admin.html` nem lê briefings.
- Teste aprovação e bloqueio de um cliente.
- Teste convite de administrador e acesso com o mesmo e-mail.
- Teste que administrador comum não consegue convidar outra pessoa.
- Confirme que nenhum service account JSON, token privado ou segredo foi adicionado ao repositório.

## Proteção adicional recomendada antes de divulgar

Configure Firebase App Check para o app Web e monitore erros de Firestore. Como o formulário permite criação pública de briefings, App Check ajuda a reduzir abuso automatizado; ele não substitui as regras de segurança.

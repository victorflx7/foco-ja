# Foco Já

> Pequenos passos, grandes conquistas.

Plataforma web responsiva de gestão de tempo e produtividade voltada para estudantes, reunindo organização de atividades, técnicas de estudo e acompanhamento de progresso em um só lugar.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Demonstração

Acesse a aplicação online: **[foco-ja — abrir app](https://foco-ja.vercel.app/)**

<!-- Depois de tirar um print da tela principal, salve em public/preview.png e descomente a linha abaixo -->
<!-- ![Preview do Foco Já](./public/preview.png) -->

## Funcionalidades

- **Dashboard interativo:** visão geral da rotina de estudos, metas diárias com barras de progresso e gráficos semanais de produtividade.
- **Gestão de atividades:** organização intuitiva de tarefas e sessões de estudo por meio de interface responsiva (desktop e mobile).
- **Cronômetro Pomodoro:** sessões focadas para manter ritmo e consistência nos estudos.
- **Método Feynman em 5 etapas:** fluxo guiado em abas para consolidar conteúdos e validar o aprendizado.
- **Autenticação completa:** cadastro, login, logout e recuperação de senha com e-mail e senha via Firebase Authentication, com mensagens de validação em português e rotas protegidas.
- **Persistência por usuário:** dados sincronizados individualmente no Cloud Firestore.

## Tecnologias utilizadas

- **Front-end:** React, Vite, React Router e Tailwind CSS
- **Back-end as a Service:** Firebase (Authentication e Cloud Firestore)
- **Deploy:** Vercel (CI/CD integrado ao GitHub)

## Como executar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/victorflx7/foco-ja.git](https://github.com/victorflx7/foco-ja.git)
   cd foco-ja
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto com as credenciais do seu projeto Firebase:
   ```env
   VITE_FIREBASE_API_KEY=sua_api_key
   VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain
   VITE_FIREBASE_PROJECT_ID=seu_project_id
   VITE_FIREBASE_STORAGE_BUCKET=seu_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
   VITE_FIREBASE_APP_ID=seu_app_id
   VITE_FIREBASE_MEASUREMENT_ID=seu_measurement_id
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run build # opcional, para testar o build de produção
   npm run dev
   ```

## Autor

Desenvolvido por **Victor Santos Matos** — [GitHub](https://github.com/victorflx7)

````md id="4d5e6f"
# 📚 FIAP BLOG MOBILE

Projeto acadêmico desenvolvido para a FIAP utilizando React Native, Expo, Node.js, Express e MongoDB.

O sistema consiste em uma plataforma de blog acadêmico mobile com gerenciamento de posts, professores e alunos.

---

# 🚀 Tecnologias Utilizadas

## Frontend
- React Native
- Expo
- Expo Router
- TypeScript
- Axios

## Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

# 📱 Funcionalidades

## 👨‍🏫 Professores
- Criar posts
- Editar posts
- Excluir posts
- Gerenciar professores
- Gerenciar alunos

## 👨‍🎓 Alunos
- Visualizar posts
- Buscar posts

## 📚 Posts
- Listagem de posts
- Busca por palavras-chave
- Visualização completa
- Criação
- Edição
- Exclusão

---

# 🔐 Autenticação
O sistema possui autenticação utilizando JWT.

Usuários podem ser:
- Professor
- Aluno

---

# 🗂 Estrutura do Projeto

## Frontend
```bash
app/
````

## Backend

```bash
blog-api/
```

---

# ⚙️ Como executar o projeto

## Backend

### Instalar dependências

```bash
npm install
```

### Rodar servidor

```bash
node server.js
```

Servidor:

```bash
http://localhost:3000
```

---

## Frontend

### Instalar dependências

```bash
npm install
```

### Rodar projeto

```bash
npx expo start
```

---

# 🛢 Banco de Dados

MongoDB local:

```bash
mongodb://127.0.0.1:27017/blogdb
```

---

# 📌 Rotas da API

## Auth

* POST /register
* POST /login

## Posts

* GET /posts
* GET /posts/:id
* POST /posts
* PUT /posts/:id
* DELETE /posts/:id

## Professores

* GET /professores
* POST /professores
* PUT /professores/:id
* DELETE /professores/:id

## Alunos

* GET /alunos
* POST /alunos
* PUT /alunos/:id
* DELETE /alunos/:id

---

# 👨‍💻 Desenvolvido por

Brunp Barros - PÓS Graduação FULLSTACK

```
```

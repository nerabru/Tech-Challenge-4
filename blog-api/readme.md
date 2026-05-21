````md
# 📚 Blog Acadêmico Mobile

Aplicação mobile desenvolvida com React Native + Expo e backend em Node.js utilizando MongoDB.

O projeto permite gerenciamento de:
- Posts
- Professores
- Alunos

Além de possuir:
- autenticação JWT
- controle de permissões
- busca de posts
- armazenamento seguro de senha com bcrypt

---

# 🚀 Tecnologias Utilizadas

## Frontend Mobile
- React Native
- Expo Router
- AsyncStorage
- Axios

## Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cors

---

# 📱 Funcionalidades

## 🔐 Autenticação
- Cadastro de usuários
- Login com JWT
- Armazenamento de token
- Controle de permissões

---

## 📝 Posts
- Criar post
- Editar post
- Excluir post
- Buscar posts
- Visualizar detalhes

---

## 👨‍🏫 Professores
- Criar professor
- Editar professor
- Excluir professor
- Listar professores

---

## 👨‍🎓 Alunos
- Criar aluno
- Editar aluno
- Excluir aluno
- Listar alunos

---

# 👥 Controle de Permissões

## Professor
Possui acesso completo:
- CRUD de posts
- CRUD de professores
- CRUD de alunos

---

## Aluno
Possui acesso apenas de visualização:
- visualizar posts
- visualizar professores
- visualizar alunos

---

# 🗂 Estrutura do Projeto

## Backend
```bash
blog-api/
````

## Frontend Mobile

```bash
blog-mobile/
```

---

# ⚙️ Como Rodar o Projeto

# 🔹 Backend

## 1. Acesse a pasta:

```bash
cd blog-api
```

---

## 2. Instale as dependências:

```bash
npm install
```

---

## 3. Inicie o MongoDB

Certifique-se de que o MongoDB está rodando localmente.

---

## 4. Rode o servidor:

```bash
node server.js
```

---

## Servidor:

```bash
http://localhost:3000
```

---

# 🔹 Frontend Mobile

## 1. Acesse a pasta:

```bash
cd blog-mobile
```

---

## 2. Instale as dependências:

```bash
npm install
```

---

## 3. Inicie o Expo:

```bash
npx expo start
```

---

# 🔗 Principais Rotas da API

## Auth

```http
POST /register
POST /login
```

---

## Posts

```http
GET /posts
GET /posts/:id
POST /posts
PUT /posts/:id
DELETE /posts/:id
```

---

## Professores

```http
GET /professores
POST /professores
PUT /professores/:id
DELETE /professores/:id
```

---

## Alunos

```http
GET /alunos
POST /alunos
PUT /alunos/:id
DELETE /alunos/:id
```

---

# 🔐 Exemplo Cadastro Usuário

## Professor

```json
{
  "email": "prof@fiap.com",
  "senha": "123456",
  "tipo": "professor"
}
```

---

## Aluno

```json
{
  "email": "aluno@fiap.com",
  "senha": "123456",
  "tipo": "aluno"
}
```

---

# 📌 Melhorias Futuras

* Melhor gerenciamento de navegação
* Upload de imagens
* Comentários em posts
* Tema dark mode
* Deploy em nuvem

---

# 👨‍💻 Desenvolvido por

BRUNO BARROS

```
```

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();

const PORT = 3000;
const JWT_SECRET = 'fiap-secret';

app.use(express.json());
app.use(cors());

// =======================
// MONGODB
// =======================

const isTest =
  process.env.NODE_ENV === 'test';

if (!isTest) {
  mongoose
    .connect(
      'mongodb://127.0.0.1:27017/blogdb'
    )
    .then(() =>
      console.log(
        'MongoDB conectado 🟢'
      )
    )
    .catch((err) =>
      console.error(err)
    );
}

// =======================
// MODELS
// =======================

// 🔹 POSTS
const PostSchema = new mongoose.Schema({
  titulo: String,

  conteudo: String,

  autor: String,

  curso: String,

  criadoEm: {
    type: Date,
    default: Date.now,
  },
});

const Post = mongoose.model(
  'Post',
  PostSchema
);

// 🔹 USERS
const UserSchema = new mongoose.Schema({
  email: String,

  senha: String,

  tipo: {
    type: String,

    enum: [
      'professor',
      'aluno',
    ],

    default: 'aluno',
  },
});

const User = mongoose.model(
  'User',
  UserSchema
);

// 🔹 PROFESSORES
const ProfessorSchema =
  new mongoose.Schema({
    nome: String,

    disciplina: String,

    email: String,
  });

const Professor = mongoose.model(
  'Professor',
  ProfessorSchema
);

// 🔹 ALUNOS
const AlunoSchema =
  new mongoose.Schema({
    nome: String,

    curso: String,

    email: String,
  });

const Aluno = mongoose.model(
  'Aluno',
  AlunoSchema
);

// =======================
// ROTAS
// =======================

app.get('/', (req, res) => {
  res.send(
    'API do Blog funcionando 🚀'
  );
});

// =======================
// AUTH
// =======================

// 🔹 REGISTER
app.post(
  '/register',
  async (req, res) => {
    try {
      const {
        email,
        senha,
        tipo,
      } = req.body;

      const userExists =
        await User.findOne({
          email,
        });

      if (userExists) {
        return res
          .status(400)
          .json({
            message:
              'Usuário já existe',
          });
      }

      const senhaHash =
        await bcrypt.hash(
          senha,
          10
        );

      const user = new User({
        email,

        senha: senhaHash,

        tipo,
      });

      await user.save();

      res.status(201).json({
        message:
          'Usuário criado com sucesso',
      });
    } catch (error) {
      res.status(500).json({
        message:
          'Erro no cadastro',
      });
    }
  }
);

// 🔹 LOGIN
app.post(
  '/login',
  async (req, res) => {
    try {
      const { email, senha } =
        req.body;

      const user =
        await User.findOne({
          email,
        });

      if (!user) {
        return res
          .status(400)
          .json({
            message:
              'Usuário não encontrado',
          });
      }

      const senhaValida =
        await bcrypt.compare(
          senha,
          user.senha
        );

      if (!senhaValida) {
        return res
          .status(400)
          .json({
            message:
              'Senha inválida',
          });
      }

      const token = jwt.sign(
        {
          id: user._id,
        },

        JWT_SECRET,

        {
          expiresIn: '1d',
        }
      );

      res.json({
        token,

        tipo: user.tipo,
      });
    } catch (error) {
      res.status(500).json({
        message:
          'Erro no login',
      });
    }
  }
);

// =======================
// POSTS
// =======================

// 🔹 LISTAR POSTS
app.get(
  '/posts',
  async (req, res) => {
    try {
      const posts =
        await Post.find();

      res.json(posts);
    } catch (err) {
      res.status(500).json({
        message:
          'Erro ao buscar posts',
      });
    }
  }
);

// 🔹 BUSCAR POST ID
app.get(
  '/posts/:id',
  async (req, res) => {
    try {
      const post =
        await Post.findById(
          req.params.id
        );

      if (!post) {
        return res
          .status(404)
          .json({
            message:
              'Post não encontrado',
          });
      }

      res.json(post);
    } catch {
      res.status(400).json({
        message: 'ID inválido',
      });
    }
  }
);

// 🔹 CRIAR POST
app.post(
  '/posts',
  async (req, res) => {
    const post = new Post(
      req.body
    );

    await post.save();

    res.status(201).json(post);
  }
);

// 🔹 EDITAR POST
app.put(
  '/posts/:id',
  async (req, res) => {
    const post =
      await Post.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(post);
  }
);

// 🔹 EXCLUIR POST
app.delete(
  '/posts/:id',
  async (req, res) => {
    await Post.findByIdAndDelete(
      req.params.id
    );

    res.json({
      mensagem:
        'Post deletado com sucesso',
    });
  }
);

// =======================
// PROFESSORES
// =======================

// 🔹 LISTAR
app.get(
  '/professores',
  async (req, res) => {
    const professores =
      await Professor.find();

    res.json(professores);
  }
);

// 🔹 CRIAR
app.post(
  '/professores',
  async (req, res) => {
    const professor =
      new Professor(req.body);

    await professor.save();

    res
      .status(201)
      .json(professor);
  }
);

// 🔹 EDITAR
app.put(
  '/professores/:id',
  async (req, res) => {
    const professor =
      await Professor.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(professor);
  }
);

// 🔹 EXCLUIR
app.delete(
  '/professores/:id',
  async (req, res) => {
    await Professor.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        'Professor deletado com sucesso',
    });
  }
);

// =======================
// ALUNOS
// =======================

// 🔹 LISTAR
app.get(
  '/alunos',
  async (req, res) => {
    const alunos =
      await Aluno.find();

    res.json(alunos);
  }
);

// 🔹 CRIAR
app.post(
  '/alunos',
  async (req, res) => {
    const aluno = new Aluno(
      req.body
    );

    await aluno.save();

    res.status(201).json(aluno);
  }
);

// 🔹 EDITAR
app.put(
  '/alunos/:id',
  async (req, res) => {
    const aluno =
      await Aluno.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(aluno);
  }
);

// 🔹 EXCLUIR
app.delete(
  '/alunos/:id',
  async (req, res) => {
    await Aluno.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        'Aluno deletado com sucesso',
    });
  }
);

// =======================
// SERVER
// =======================

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(
      `Servidor rodando na porta ${PORT} 🚀`
    );
  });
}

module.exports = app;

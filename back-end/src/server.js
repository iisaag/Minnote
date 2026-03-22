const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const db = require('./db');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send("🗒️ Minnote API rodando!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

const usuarioRoutes = require("./routes/usuarioRoutes");
app.use("/usuarios", usuarioRoutes)

const paginaRoutes = require('./routes/paginaRoutes');
app.use('/paginas', paginaRoutes);
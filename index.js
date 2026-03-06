const express = require("express");
const app = express();

app.get("/:nome/:idade",(req,rest) => {
    const {nome, idade} = req.params;
  rest.status(200).json({
    mensagem: `Seja Bem-Vindo ${nome}, você tem ${ idade } anos!`
  });
});

app.listen(3004, () => {
  console.log("Minajj o servidor está ligado");
});
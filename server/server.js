const express = require("express");
const sequelize = require("./config/database");
const cors = require("cors");
const app = express();
app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API e-sport fonctionne bien !");
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Connexion MySQL réussie");
  })
  .catch((error) => {
    console.error("Erreur de connexion MySQL :", error);
  });

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});

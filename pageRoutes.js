const express = require("express");
const router = express.Router();

const frutas = ["Manzana", "Pera", "Frutilla"];

router.get("/frutas", (req, res) => {
  res.render("frutas", { title: "Lista de Frutas", frutas });
});

router.post("/frutas", (req, res) => {
  //   console.log(req.body);
  console.log(req.body.nombreFruta);
  const frutaAgregada = req.body.nombreFruta;
  frutas.push(frutaAgregada);
  res.redirect("/frutas");
});

router.post("/frutas/eliminar", (req, res) => {
  console.log(req.body.nombreFrutaEliminada);
  const frutaEliminada = req.body.nombreFrutaEliminada;
  const index = frutas.findIndex(
    (fruta) => fruta.toLowerCase() === frutaEliminada.toLowerCase()
  );
  if (index !== -1) {
    frutas.splice(index, 1);
  }
  res.redirect("/frutas");
});
module.exports = router;

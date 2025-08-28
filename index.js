const express = require("express");
const app = express();
const port = 3000;
const router = require("./pageRoutes");

app.set("view engine", "ejs");
app.use(express.static("public")); // para archiuvos estaticos, en carpeta pubic, en este caso no se usa
app.use(express.urlencoded({ extended: true })); // para recibir datos de forms
app.use(router);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

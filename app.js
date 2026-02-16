const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");
const hbs = require("hbs");
const fs = require("fs");

app.use(express.urlencoded({ extended: true }));

// Rutas
app.get("/", (req, res) => {
  res.send("¡Hola Mundo con Express!");
});

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

// Handlebars
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");
hbs.registerPartials(__dirname + "/views/partials"); // Registramos los parciales

app.get("/perfil", (req, res) => {
  res.render("perfil", {
    nombre: "Ana",
    profesion: "Desarrolladora Web",
  });
});

// Helper para la clase de prioridad
hbs.registerHelper("priorityClass", function (priority) {
  if (priority === "alta") {
    return "priority-high";
  } else if (priority === "media") {
    return "priority-medium";
  } else {
    return "priority-low";
  }
});

// Middleware
app.use(express.static("public"));

// Bootstrap
app.use(
  "/css",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/css")),
);
app.use(
  "/js",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/js")),
);

app.get("/dashboard", (req, res) => {
  const data = {
    user: {
      name: "Carlos",
      isAdmin: true,
    },
    projects: [
      {
        name: "API Gateway",
        isCompleted: false,
        tasks: [
          { description: "Diseñar endpoints", priority: "alta" },
          { description: "Implementar JWT", priority: "alta" },
          { description: "Crear documentación", priority: "media" },
        ],
      },
      {
        name: "Refactor del Frontend",
        isCompleted: true,
        tasks: [
          { description: "Migrar a React 18", priority: "baja" },
          { description: "Actualizar dependencias", priority: "baja" },
        ],
      },
      {
        name: "Base de Datos",
        isCompleted: false,
        tasks: [], // Proyecto sin tareas para probar el condicional 'else'
      },
    ],
  };
  res.render("dashboard", data);
});

// --- RUTA GET: Mostrar Mensajes ---
app.get("/", (req, res) => {
  // 1. Leer el archivo de forma síncrona
  const contenido = fs.readFileSync("mensajes.json", "utf-8");

  // 2. Convertir el string a un array de objetos
  const mensajes = JSON.parse(contenido);

  // 3. Generar un HTML simple para mostrar los mensajes
  let html = "<h1>Muro de Mensajes</h1>";
  mensajes.forEach((m) => {
    html += `<p><strong>${m.usuario}:</strong> ${m.mensaje}</p>`;
  });
  html += '<hr><a href="/index.html">Escribir nuevo mensaje</a>';

  // 4. Enviar la respuesta
  res.send(html);
});

// --- RUTA POST: Guardar Mensaje ---
app.post("/nuevo-mensaje", (req, res) => {
  // 1. Obtener datos del formulario
  const nuevoMensaje = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje,
  };

  // 2. Leer el archivo actual y convertirlo a array
  const contenido = fs.readFileSync("mensajes.json", "utf-8");
  const mensajes = JSON.parse(contenido);

  // 3. Agregar el nuevo mensaje al array
  mensajes.push(nuevoMensaje);

  // 4. Convertir de nuevo a JSON y guardar en el archivo
  fs.writeFileSync("mensajes.json", JSON.stringify(mensajes, null, 2));

  // 5. Redireccionar al inicio para ver el cambio
  res.redirect("/");
});

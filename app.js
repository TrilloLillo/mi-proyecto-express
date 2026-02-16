const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");
const hbs = require("hbs");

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

 app.get('/dashboard', (req, res) => {
                  const data = {
                    user: {
                      name: 'Carlos',
                      isAdmin: true
                    },
                    projects: [
                      {
                        name: 'API Gateway',
                        isCompleted: false,
                        tasks: [
                          { description: 'Diseñar endpoints', priority: 'alta' },
                          { description: 'Implementar JWT', priority: 'alta' },
                          { description: 'Crear documentación', priority: 'media' }
                        ]
                      },
                      {
                        name: 'Refactor del Frontend',
                        isCompleted: true,
                        tasks: [
                          { description: 'Migrar a React 18', priority: 'baja' },
                          { description: 'Actualizar dependencias', priority: 'baja' }
                        ]
                      },
                      {
                        name: 'Base de Datos',
                        isCompleted: false,
                        tasks: [] // Proyecto sin tareas para probar el condicional 'else'
                      }
                    ]
                  };
                  res.render('dashboard', data);
                });
const express = require('express');

const estudiantesRoutes = require('./routes/estudiantes.routes');
const docentesRoutes = require('./routes/docentes.routes');
const cursosRoutes = require('./routes/cursos.routes');
const matriculasRoutes = require('./routes/matriculas.routes');
const calificacionesRoutes = require('./routes/calificaciones.routes');

const app = express();

app.use(express.json());

app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/docentes', docentesRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/matriculas', matriculasRoutes);
app.use('/api/calificaciones', calificacionesRoutes);

module.exports = app;
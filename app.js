const path = require('path');
const express = require('express');

const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const pageRoutes = require('./routes/pages');
const studentRoutes = require('./routes/students');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware (order matters)
app.use(logger);                                   // custom middleware
app.use(express.urlencoded({ extended: true }));   // parse HTML form data
app.use(express.json());                           // parse JSON bodies
app.use(express.static(path.join(__dirname, 'public'))); // static files

// Routes
app.use('/', pageRoutes);
app.use('/students', studentRoutes);
app.use('/api', apiRoutes);

// Error handling (must be last)
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

module.exports = app;

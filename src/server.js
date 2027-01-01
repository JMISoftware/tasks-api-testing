const { crearApp } = require('./app');
crearApp().listen(3000, () => console.log('API en http://localhost:3000'));

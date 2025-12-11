// index.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');
const bcrypt = require('bcrypt');

const { ensureAdmin } = require('./src/api/middlewares/ensureAdmin');
const productRoutes = require('./src/api/routes/product.routes');
const salesRoutes = require('./src/api/routes/sales.routes');
const authRoutes = require('./src/api/routes/auth.routes');
const adminRoutes = require('./src/api/routes/admin.routes');

const { readJson, writeJson } = require('./src/api/utils/file');
const { DATA_FILES } = require('./src/api/config');

const app = express();
const PORT = process.env.PORT || 3000;

// views EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));
app.use(expressLayouts);
app.set('layout', 'layout.ejs');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(session({ secret: 'tp-secret', resave: false, saveUninitialized: false }));

// static (public)
app.use(express.static(path.join(__dirname, 'src', 'public')));

// servir uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// mount api routes
app.use('/api/products', productRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/auth', authRoutes);

// admin views & routes (use same middleware)
app.use('/admin', adminRoutes);

// root sirve index.html frontend
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'src', 'public', 'index.html')));

// crear admin inicial si no existe
(async () => {
  const users = readJson(DATA_FILES.users);
  if(!users.find(u => u.email === 'admin@tp.local')){
    const hash = await bcrypt.hash('admin123', 10);
    users.push({ id: 1, name: 'admin', email: 'admin@tp.local', password: hash, role: 'admin' });
    writeJson(DATA_FILES.users, users);
    console.log('admin creado: admin@tp.local / admin123');
  }
})();

// 404 handler
app.use((req, res) => {
  if(req.path.startsWith('/api/')) return res.status(404).json({ error: 'not found' });
  res.status(404).send('pagina no encontrada');
});

app.listen(PORT, () => console.log('server listening on http://localhost:' + PORT));

//pantalla de registro
app.get('/register', (req, res) => {
  res.render('register', { error: null });
});

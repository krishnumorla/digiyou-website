const express = require('express');
const path = require('path');
const fs = require('fs/promises');
const helmet = require('helmet');
const compression = require('compression');
const site = require('./data/site');

const app = express();
const PORT = process.env.PORT || 3000;
const ENQUIRIES_FILE = path.join(__dirname, 'data', 'enquiries.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", 'https://fonts.googleapis.com'],
      styleSrcAttr: ["'unsafe-inline'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:'],
      scriptSrc: ["'self'"]
    }
  }
}));
app.use(compression());
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));
app.use('/vendor', express.static(path.join(__dirname, 'node_modules', 'lenis', 'dist'), { maxAge: '30d' }));

// Make site data + current path available to every view
app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.path = req.path;
  res.locals.year = new Date().getFullYear();
  next();
});

const pages = {
  '/': ['index', 'Digital Marketing Agency in Vizag & Hyderabad'],
  '/about': ['about', 'About Us'],
  '/services': ['services', 'Services'],
  '/approach': ['approach', 'Our Approach'],
  '/work': ['work', 'Our Work']
};
for (const [route, [view, title]] of Object.entries(pages)) {
  app.get(route, (req, res) => res.render(view, { title }));
}

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact', sent: req.query.sent === '1', errors: [], form: {} });
});

app.post('/contact', async (req, res) => {
  const clean = (v, max) => String(v || '').trim().slice(0, max);
  const form = {
    name: clean(req.body.name, 100),
    email: clean(req.body.email, 150),
    phone: clean(req.body.phone, 30),
    service: clean(req.body.service, 80),
    budget: clean(req.body.budget, 50),
    message: clean(req.body.message, 3000)
  };
  // honeypot field for bots
  if (req.body.website) return res.redirect('/contact?sent=1');

  const errors = [];
  if (!form.name) errors.push('Please enter your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.push('Please enter a valid email.');
  if (form.message.length < 10) errors.push('Please tell us a little about your project (10+ characters).');

  if (errors.length) {
    return res.status(400).render('contact', { title: 'Contact', sent: false, errors, form });
  }

  try {
    let list = [];
    try { list = JSON.parse(await fs.readFile(ENQUIRIES_FILE, 'utf8')); } catch { /* first enquiry */ }
    list.push({ ...form, at: new Date().toISOString() });
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(list, null, 2));
    // TODO: plug in email (e.g. nodemailer) or a CRM / WhatsApp API here.
    res.redirect('/contact?sent=1');
  } catch (err) {
    console.error(err);
    res.status(500).render('contact', { title: 'Contact', sent: false, errors: ['Something went wrong. Please email us instead.'], form });
  }
});

app.use((req, res) => res.status(404).render('404', { title: 'Page not found' }));

app.listen(PORT, () => console.log(`DigiYou site running at http://localhost:${PORT}`));

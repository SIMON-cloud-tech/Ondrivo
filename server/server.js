require('dotenv').config();

// ─── IMPORTS ───
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const fs = require('fs');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler } = require('./utils/errorHandler');

// ─── ROUTES ───
const authRoutes = require('./routes/authRoute');
const resetRoutes = require('./routes/resetRoute');
const blogRoutes = require('./routes/blogRoute');
const projectRoutes = require('./routes/projectRoute');
const testimonialsRoutes = require('./routes/testimonialRoute');
const dashboardRoutes = require('./routes/dashboardRoute');
const caseStudyRoutes = require('./routes/CaseStudyRoute');
const chatbotRoutes = require('./routes/chatbotRoute');

// ─── APP SETUP ───
const app = express();
const PORT = process.env.PORT || 5000;

const FRONTEND_ORIGIN = process.env.NODE_ENV === 'production'
  ? 'https://ondrivo.onrender.com'
  : 'http://localhost:5173';

app.set('trust proxy', 1);

// ─── MIDDLEWARE ───
app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// ─── STATIC FILES ───
const clientDistPath = path.resolve(__dirname, '../client/dist/client');
const serverEntryPath = path.resolve(__dirname, '../client/dist/server/entry-server.js');

app.use(express.static(clientDistPath, { index: false }));

app.use('/uploads', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', FRONTEND_ORIGIN);
  res.header('Access-Control-Allow-Credentials', 'true');
  next();
}, express.static(path.join(__dirname, 'uploads')));

app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// ─── PUBLIC ROUTES ───
app.use('/api', authRoutes);
app.use('/api/reset', resetRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/testimonials', testimonialsRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/case-studies', caseStudyRoutes);

app.get('/api/config', (req, res) => {
  res.json({
    whatsappNumber: process.env.VITE_WHATSAPP_NUMBER || 254703433014,
    phoneNumber: process.env.VITE_PHONE_NUMBER || 254703433014,
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ─── PROTECTED ROUTES ───
app.use('/api/dashboard', dashboardRoutes);

// ─── SSR CATCH-ALL ROUTE ───
app.use(async (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
    return next();
  }

  try {
    const template = fs.readFileSync(path.join(clientDistPath, 'index.html'), 'utf-8');
    const { render } = await import(serverEntryPath);
    const { html, helmet } = render(req.originalUrl);

    const headTags = helmet
      ? `${helmet.title?.toString() || ''}${helmet.meta?.toString() || ''}${helmet.link?.toString() || ''}`
      : '';

    const finalHtml = template
      .replace('</head>', `${headTags}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
  } catch (err) {
  console.error('SSR Render Error:', err);
  next(err);
}
});

// ─── 404 FOR UNMATCHED API ROUTES ───
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// ─── GLOBAL ERROR HANDLER ───
app.use(errorHandler);

// ─── START SERVER ───
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
  });
});

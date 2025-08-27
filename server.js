const express = require('express');
const compression = require('compression');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(compression());

// Serve env.js dynamically
app.get('/env.js', (req, res) => {
  res.type('application/javascript').send(
    `window.__ENV = {
      SUPABASE_URL: ${JSON.stringify(process.env.SUPABASE_URL || '')},
      SUPABASE_ANON_KEY: ${JSON.stringify(process.env.SUPABASE_ANON_KEY || '')},
      GEMINI_API_KEY: ${JSON.stringify(process.env.GEMINI_API_KEY || '')}
    };`
  );
});

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Fallback for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

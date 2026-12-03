// server.js: liga a API no Render usando a porta do ambiente.
import app from './app.js';

if (!process.env.JWT_SECRET) {
  console.error('Falta a variável JWT_SECRET no Render.');
  process.exit(1);
}

const PORT = process.env.PORT || 10000;
const HOST = '0.0.0.0';
const API_URL = process.env.RENDER_EXTERNAL_URL || 'https://deskcorp.onrender.com';

app.listen(PORT, HOST, () => {
  console.log(`API rodando em ${API_URL} (porta ${PORT})`);
});
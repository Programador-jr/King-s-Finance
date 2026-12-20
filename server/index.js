// Servidor Express da King's Finance.
// Entrega as páginas geradas pelo Astro (pasta dist/) no caminho /finance.
// Rotas de API futuras (ex.: "Envie sua dúvida") entram aqui.
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(raiz, '..', 'dist');
const BASE = '/finance';
const porta = Number(process.env.PORT) || 3000;

const app = express();
app.disable('x-powered-by');

app.get('/', (_req, res) => res.redirect(302, `${BASE}/`));
// HTML sempre revalidado (o leitor vê a versão nova logo após o deploy);
// arquivos de _astro/ têm hash no nome e podem ficar em cache por um ano.
app.use(BASE, express.static(dist, {
  extensions: ['html'],
  setHeaders: (res, arquivo) => {
    if (arquivo.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    else if (arquivo.includes(`${path.sep}_astro${path.sep}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    else res.setHeader('Cache-Control', 'public, max-age=3600');
  },
}));
app.use((_req, res) => res.status(404).sendFile(path.join(dist, '404.html')));

app.listen(porta, () => {
  console.log(`King's Finance em http://localhost:${porta}${BASE}/`);
});

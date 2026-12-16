/** Servidor HTTP local de EduGame. No utiliza backend externo ni base de datos. */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const port = Number(process.env.PORT || 3000);
const host = '127.0.0.1';

const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml'
};

http.createServer(async (request, response) => {
    try {
        const url = new URL(request.url, `http://${host}`);
        const requestedPath = url.pathname === '/'
            ? '/index.html'
            : decodeURIComponent(url.pathname);
        const filePath = path.resolve(root, `.${requestedPath}`);

        // Impide que una ruta solicitada salga de la carpeta pública.
        if (!filePath.startsWith(root)) {
            throw new Error('Ruta fuera de public');
        }

        const data = await fs.readFile(filePath);
        response.writeHead(200, {
            'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream'
        });
        response.end(data);
    } catch {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Recurso no encontrado');
    }
}).listen(port, host, () => {
    console.log(`EduGame disponible en http://${host}:${port}`);
});

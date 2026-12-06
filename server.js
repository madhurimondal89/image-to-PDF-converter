const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.disable('x-powered-by');

// Security headers across all responses
app.use((req, res, next) => {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
        'Content-Security-Policy',
        [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://partner.googleadservices.com https://www.googletagmanager.com https://*.google.com https://*.gstatic.com",
            "worker-src 'self' blob:",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
            "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
            "img-src 'self' data: blob: https:",
            "connect-src 'self' blob: data: https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://*.google.com https://*.gstatic.com",
            "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://*.google.com",
            "object-src 'none'",
            "base-uri 'self'"
        ].join('; ')
    );
    next();
});

// Canonical clean-URL redirects
app.get('/heic-tiff-to-pdf.html', (req, res) => res.redirect(301, '/heic-tiff-to-pdf'));
app.get('/guide.html', (req, res) => res.redirect(301, '/guide'));

const LONG_CACHE_EXTS = new Set(['.js', '.css', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.woff2', '.webmanifest']);

app.use(
    express.static(path.join(__dirname, 'public'), {
        setHeaders: (res, filePath) => {
            const ext = path.extname(filePath).toLowerCase();
            if (LONG_CACHE_EXTS.has(ext)) {
                res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            } else {
                res.setHeader('Cache-Control', 'public, max-age=300');
            }
        }
    })
);

app.get('/', (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/heic-tiff-to-pdf', (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.sendFile(path.join(__dirname, 'public', 'heic-tiff-to-pdf.html'));
});

app.get('/guide', (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.sendFile(path.join(__dirname, 'public', 'guide.html'));
});

app.use((req, res) => {
    res.status(404);
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});

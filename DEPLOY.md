# Guía de publicación de blin404.net / blin404.org

Esta web es estática (`index.html`, `styles.css`, `app.js`), de **solo lectura** para quien la visite y sin backend necesario.

## 1. Registrar el dominio (elige una extensión)
- **Cloudflare Registrar** (`https://dash.cloudflare.com`): precio de coste sin recargo (+ 0,20 $ tasa ICANN), privacidad WHOIS y DNSSEC gratis. Requiere usar los *nameservers* de Cloudflare.
- **Porkbun** (`https://porkbun.com`): precios bajos (~12,52 $/año `.net`, ~7,98–10,72 $/año `.org` según registro/promo), privacidad WHOIS, DNS, SSL y reenvío de correo gratis, con libertad para usar cualquier DNS.

## 2. Publicar gratis en GitHub Pages (`bliN404`)
1. Crear un repositorio público (ej. `blin404-web`) en GitHub (`bliN404`) y subir `index.html`, `styles.css` y `app.js`.
2. Activar **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
3. Mientras compras el dominio, ya funciona gratis en `https://blin404.github.io/blin404-web/`.

## 3. Conectar tu dominio propio (`blin404.net` o `blin404.org`)
En el panel DNS de tu registrador añade estos registros para GitHub Pages:

| Tipo | Nombre | Valor |
| :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `blin404.github.io` |

Después, en **Settings → Pages → Custom domain**, escribe `blin404.net` (o `blin404.org`) y activa **Enforce HTTPS**.

*(Alternativa: si compras el dominio en Cloudflare, puedes conectar el mismo repositorio de GitHub a **Cloudflare Pages** y Cloudflare configura DNS y HTTPS automáticamente.)*

# Deploying Daruma Resorts & Convention on Hostinger Shared Hosting

This website is built as zero-dependency static HTML5, CSS3, and vanilla JavaScript—ideal for Hostinger Shared Hosting (`public_html`) with no Node.js runtime or build step required.

## Files Included
- `index.html`, `404.html` — Semantic HTML pages
- `styles.css`, `script.js` — Styling & interactive features (Dawn-to-Dusk switcher, lightbox gallery, GPS copy, WhatsApp & email inquiry builder)
- `assets/images/` — Cleanly prepared resort photography (`20` plates)
- `assets/brand/` & `favicon.svg` — Vector architectural monogram
- `.htaccess` — Hostinger LiteSpeed/Apache GZIP compression, asset caching, custom 404, and security headers
- `robots.txt`, `sitemap.xml` — Search engine configuration

## Step-by-Step Deployment via Hostinger hPanel
1. **Open File Manager** in Hostinger hPanel (`Websites -> Manage -> File Manager`) and open `public_html`.
2. **Clear default placeholder** (`default.php`, if present) inside `public_html`.
3. **Upload all contents** of `c:\Darumaresorts.com` directly into `public_html` (making sure `.htaccess` and `index.html` sit directly at `public_html/.htaccess` and `public_html/index.html`, not inside an extra nested folder).
   - *Tip:* Compress the contents into a `.zip` and use File Manager's **Extract** into `public_html` for the fastest upload.
4. **Enable SSL & Force HTTPS**:
   - In hPanel go to **Security -> SSL** and install the free SSL certificate for `darumaresorts.com`.
   - Toggle **Force HTTPS** ON.

## Security Note
Do **not** include client account passwords anywhere in website code or repositories, and advise the client to change the Gmail password that was forwarded in plain text.

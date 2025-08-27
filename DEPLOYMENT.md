# Deployment Guide for Programming and AI Club Website

## Prerequisites

- A cPanel hosting account (e.g., from Namecheap)
- Node.js support on your hosting (Node.js version 18+ recommended)
- Access to cPanel File Manager or FTP credentials

## Preparation Steps

1. Build your Next.js application locally as a static export:
   ```bash
   npm run build
   ```
   
   The `output: 'export'` setting in next.config.mjs will generate static HTML files in the `out` directory.

2. Make sure all required files are ready:
   - `out/` directory (contains the static export)
   - `.htaccess` (URL rewriting rules with `Options -Indexes` to prevent directory listing)
   - `index.html` (fallback index file)

## Deployment Options

### Option 1: Manual Upload (Static Files)

1. Log in to your cPanel account
2. Navigate to File Manager or use FTP client
3. Upload the following to your public_html directory or subdirectory:
   - All contents of the `out/` directory (static HTML, CSS, JS files)
   - `.htaccess` file (with directory listing disabled)
   - Make sure `index.html` is in the root directory

4. No need to set up Node.js as this is a static site deployment

### Option 2: Git Deployment (if available)

1. Set up Git version control in cPanel
2. Configure your repository URL
3. Update the `.cpanel.yml` file to copy the static files:
   ```yaml
   ---
   deployment:
     tasks:
       - export DEPLOYPATH=/home/username/public_html/
       - /bin/cp -R out/* $DEPLOYPATH
       - /bin/cp public/.htaccess $DEPLOYPATH
   ```
4. Pull changes from your repository

## Troubleshooting

- If you still see directory listing instead of your website, check:
  - That `.htaccess` file is properly uploaded with `Options -Indexes` directive
  - That `index.html` exists in the root directory
  - That all static files from the `out/` directory are properly uploaded
  - cPanel's "Indexes" feature settings (set to "No Indexing")

- If you encounter 404 errors, check your `.htaccess` file and make sure mod_rewrite is enabled
- Make sure all file permissions are set correctly (755 for directories, 644 for files)
- Check the error logs in cPanel for any issues

## Post-Deployment

1. Test all website functionality to ensure it works properly
2. Verify that no directory listing is shown anywhere on the site
3. Submit your sitemap to Google Search Console
4. Monitor server logs for any errors
5. Set up regular backups of your static files
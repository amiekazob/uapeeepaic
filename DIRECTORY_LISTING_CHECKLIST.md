# Directory Listing Fix Checklist

## Build Steps (Local)

- [ ] Ensure next.config.mjs has `output: 'export'` setting
- [ ] Run `npm run build` to generate static files in the `out` directory
- [ ] Verify that the `out` directory contains all necessary files

## Upload Steps (cPanel)

- [ ] Log in to cPanel
- [ ] Navigate to File Manager
- [ ] Go to your website's root directory (usually public_html)
- [ ] Upload all contents from the `out` directory
- [ ] Upload the .htaccess file with `Options -Indexes` directive
- [ ] Ensure index.html is in the root directory

## Verification Steps

- [ ] Visit your website to ensure it loads properly
- [ ] Try accessing directories without index files to verify directory listing is disabled
- [ ] Check that all pages and functionality work correctly

## If Issues Persist

- [ ] Disable directory listing through cPanel's "Indexes" feature
- [ ] Check file permissions (755 for directories, 644 for files)
- [ ] Review server error logs in cPanel
- [ ] Contact hosting provider for assistance
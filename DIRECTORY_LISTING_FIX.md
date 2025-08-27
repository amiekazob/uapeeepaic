# Fixing Directory Listing Issue on cPanel

## Problem

When accessing the website at `https://uapeeepaic.com/`, instead of seeing the actual website content, a directory listing is displayed showing all files and folders in the root directory. This is a security risk and not the intended behavior.

## Solution

The following changes have been made to fix this issue:

1. **Added `Options -Indexes` to .htaccess file**
   - This directive explicitly disables directory listing in Apache

2. **Created a fallback index.html file**
   - Added a simple index.html file in the public directory that redirects to the root URL

3. **Updated Next.js configuration for static export**
   - Modified next.config.mjs to use `output: 'export'` for static HTML generation
   - Updated package.json with export script
   - Updated deployment files to use static export approach

## Deployment Steps

1. **Build the static export**
   ```bash
   npm run build
   ```
   This will generate static files in the `out` directory

2. **Upload the static files to cPanel**
   - Log in to your cPanel account
   - Navigate to File Manager
   - Go to your website's root directory (usually public_html)
   - Upload all contents from the `out` directory
   - Upload the .htaccess file with `Options -Indexes` directive
   - Make sure index.html is in the root directory

3. **Verify the fix**
   - Visit your website to ensure it loads properly
   - Try accessing directories without index files to verify directory listing is disabled

## Alternative Solutions (if the above doesn't work)

1. **Disable directory listing through cPanel**
   - Log in to cPanel
   - In the "Advanced" section, click on "Indexes"
   - Navigate to your website's directory
   - Select "No Indexing" option and save

2. **Contact hosting provider**
   - If the issue persists, contact your hosting provider for assistance with server configuration

## Prevention

- Always include proper index files in all publicly accessible directories
- Use .htaccess rules to control access to directories
- Regularly check your website to ensure it's displaying correctly
- Use static exports for Next.js applications on shared hosting
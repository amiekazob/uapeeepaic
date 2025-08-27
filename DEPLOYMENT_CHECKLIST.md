# Deployment Checklist for cPanel Hosting

## Pre-Deployment

- [ ] Run `npm run build` to create production build
- [ ] Update Google Analytics ID in `app/layout.tsx` with your actual measurement ID
- [ ] Verify all environment variables are properly set
- [ ] Test the application locally using `npm run start-server`
- [ ] Check that all links and resources work correctly

## Hosting Setup

- [ ] Purchase hosting plan from Namecheap or preferred provider
- [ ] Purchase or connect domain name
- [ ] Access cPanel dashboard
- [ ] Verify Node.js support is available (version 18+ recommended)

## File Upload

- [ ] Upload `.next/` directory (contains built application)
- [ ] Upload `public/` directory (contains static assets)
- [ ] Upload `package.json` (for dependencies)
- [ ] Upload `server.js` (custom Express server)
- [ ] Upload `.htaccess` (URL rewriting rules)

## Server Configuration

- [ ] Install dependencies using `npm install --production`
- [ ] Set up Node.js application in cPanel
  - [ ] Set application path to website directory
  - [ ] Set application URL to domain
  - [ ] Set application startup file to `server.js`
  - [ ] Set application mode to Production
  - [ ] Set Node.js version to 18.x or higher
- [ ] Configure SSL certificate (Let's Encrypt or provider's SSL)
- [ ] Set up proper file permissions (755 for directories, 644 for files)

## Post-Deployment

- [ ] Test website on live domain
- [ ] Verify SSL is working correctly
- [ ] Check that all pages load properly
- [ ] Verify all forms and interactive elements work
- [ ] Submit sitemap to Google Search Console
- [ ] Verify Google Analytics is tracking correctly
- [ ] Test website on mobile devices
- [ ] Check website loading speed

## Maintenance Plan

- [ ] Set up regular backups
- [ ] Plan for future updates
- [ ] Monitor server logs
- [ ] Set up uptime monitoring
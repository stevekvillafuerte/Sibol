# Sibol

## GitHub Pages

Push to `main` or `master`, then in the repository settings choose **Pages → Build and deployment → GitHub Actions**. The workflow builds the app with the correct base path for either a project page or a user/organization page.

## Firebase Hosting

The Firebase Hosting configuration serves the production build in `dist` and falls back to `index.html` for client-side routes.

1. Install the Firebase CLI: `npm install -g firebase-tools`
2. Sign in and select your Firebase project: `firebase login` and `firebase use --add`
3. Build and deploy: `npm ci`, `npm run build`, then `firebase deploy --only hosting`

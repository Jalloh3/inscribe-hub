# Inscribe Hub

**Inscribe Hub** is a multi-page web platform that brings together professional services and specialist departments. **Barakah Essentials** is its commerce sub-brand.

> This repository contains the current website source. Review the deployment and Firebase configuration for your environment before publishing changes.

## Website sections

The repository currently includes these HTML pages:

| File | Purpose |
|---|---|
| `index.html` | Main website entry point |
| `about.html` | About Inscribe Hub |
| `services.html` | Services overview |
| `contact.html` | Contact page |
| `faq.html` | Frequently asked questions |
| `scholarships.html` | Scholarship information |
| `umrah.html` | Umrah guidance |
| `barakah.html` | Barakah Essentials storefront |
| `admin.html` | Barakah Essentials store administration |

## Technology

- HTML, CSS, and JavaScript for the website pages
- Firebase Hosting configuration in `firebase.json`
- Firebase Authentication and Cloud Firestore for the Barakah Essentials store
- Firestore security rules in `firestore.rules`
- Node.js, Express, and Firebase Admin SDK in `backend/` for the order API

## Getting started

1. Clone or download this repository.
2. Review `SETUP.md` for the Barakah Essentials Firebase setup.
3. Configure the Firebase web settings in `store-config.js`.
4. Configure and deploy the backend separately if using the order API. See the backend environment requirements before starting it.
5. Test the public pages, admin login, product management, and order flow in a non-production environment before launch.

### Backend

The backend is an independent Node.js service.

```bash
cd backend
npm install
npm start
```

The service requires `FRONTEND_URL` (exact comma-separated website origins) and `FIREBASE_SERVICE_ACCOUNT` (service-account JSON stored as a hosting secret). Never commit credentials. Run `npm test` in `backend/` before deployment.

## Important security notes

- The Firebase web configuration in `store-config.js` is client-side configuration, not an admin credential. Access control must be enforced by Firestore Security Rules.
- Keep Firebase service-account credentials and backend environment files private.
- Verify that all customer order submissions use the intended server-side validation and stock transaction flow.
- Firestore rules deny direct customer writes to products and orders. Order creation and stock deduction must go through the trusted backend.
- Configure the same Firebase administrator UID in `store-config.js` and `firestore.rules` before deploying the admin page.
- The backend requires secret Firebase Admin credentials, exact allowed frontend origins, and rate-limits order requests. Public Firebase test endpoints have been removed.
- Run the backend syntax test and test the complete flow in a staging Firebase project before production.

## Project structure

```text
.
├── backend/           # Express API and Firebase Admin integration
├── admin.html         # Store administration interface
├── barakah.html       # Barakah Essentials storefront
├── index.html         # Main website
├── about.html
├── services.html
├── scholarships.html
├── umrah.html
├── contact.html
├── faq.html
├── store-config.js    # Public Firebase web configuration
├── firestore.rules    # Firestore access rules
├── firebase.json      # Firebase Hosting configuration
└── SETUP.md           # Store setup guide
```

## Status

This README describes the files currently present in the repository. It is not a production-readiness or security certification. Validate the live deployment, Firebase rules, backend integration, and user flows before accepting real orders.

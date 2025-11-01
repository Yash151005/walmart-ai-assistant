# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Walmart AI Assistant (Prototype)

Lightweight AI shopping assistant prototype with a React frontend and Node/Express backend. Includes a local demo-mode assistant (see frontend assistant logic) and example product/user data.

## Contents / Quick Links
- Project root: [package.json](package.json)  
- Frontend app: [frontend/package.json](frontend/package.json), entry: [frontend/index.html](frontend/index.html)  
- Frontend assistant UI & logic: [`Assistant` / `generateAIResponse` / `responseData`](frontend/src/pages/Assistant.jsx) — open: [frontend/src/pages/Assistant.jsx](frontend/src/pages/Assistant.jsx)  
- Backend server: [backend/app.js](backend/app.js), backend package: [backend/package.json](backend/package.json)  
- Backend config: [backend/config/db.js](backend/config/db.js)  
- Backend controllers: [backend/controllers/aiController.js](backend/controllers/aiController.js), [backend/controllers/productController.js](backend/controllers/productController.js), [backend/controllers/userController.js](backend/controllers/userController.js)  
- Backend models: [backend/models/productModel.js](backend/models/productModel.js), [backend/models/userModel.js](backend/models/userModel.js)  
- Example data files: [data/products.json](data/products.json), [data/users.json](data/users.json)  
- AR prototype (static): [ar-prototype/index.html](ar-prototype/index.html)  
- Docs: [docs/README.md](docs/README.md)

## What this project does
- Frontend: React UI with a chat interface, voice input via Web Speech API, and demo-mode AI responses implemented in [frontend/src/pages/Assistant.jsx](frontend/src/pages/Assistant.jsx).
- Backend: Node/Express server (API, controllers, models) scaffolded in the `backend/` folder. Example database config at [backend/config/db.js](backend/config/db.js).
- Data: Local JSON datasets in `data/` used for demo and development.

## Getting started (development)
1. Clone the repo (already in workspace).
2. Backend
   - cd backend
   - Install dependencies:
     ```sh
     npm install
     ```
   - Start server (if app uses a script):
     ```sh
     npm start
     # or
     node app.js
     ```
   - Note: backend uses environment config in [.env](http://_vscodecontentref_/0) and includes a Firebase admin JSON: [walmart-sparkathon-demo-firebase-adminsdk-fbsvc-c464e1bac5.json](http://_vscodecontentref_/1)

3. Frontend (Vite/React)
   - cd frontend
   - Install dependencies:
     ```sh
     npm install
     ```
   - Start dev server:
     ```sh
     npm run dev
     ```
   - Open the URL shown by Vite (usually http://localhost:5173)

## Notes for developers
- Chat/assistant demo logic is centralized in the [responseData](http://_vscodecontentref_/2) array and [generateAIResponse](http://_vscodecontentref_/3) inside [Assistant.jsx](http://_vscodecontentref_/4). Replace or extend that logic to integrate a real AI API or backend endpoint.
- Voice input uses the browser Web Speech API; see the [VoiceInput](http://_vscodecontentref_/5) component in [Assistant.jsx](http://_vscodecontentref_/6). Not all browsers fully support it—Chrome/Edge/Safari recommended.
- Backend controllers (e.g. [aiController](http://_vscodecontentref_/7)) are entry points to hook real AI services or databases.

## Data & config
- Demo data: [products.json](http://_vscodecontentref_/8), [users.json](http://_vscodecontentref_/9)
- DB config: [db.js](http://_vscodecontentref_/10)
- Sensitive credentials: remove or secure any private keys before publishing. The repo currently contains a Firebase admin JSON under [backend](http://_vscodecontentref_/11)—ensure this is protected.

## Contributing
- Fork, create a feature branch, open a PR.
- Keep UI components reusable (see [ChatBot](http://_vscodecontentref_/12) and [VoiceInput](http://_vscodecontentref_/13) in frontend/src/pages/Assistant.jsx).
- Add tests where appropriate and update docs in [README.md](http://_vscodecontentref_/14).


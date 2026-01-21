# BM1 Tech Task - Community Directory

A modern, responsive User Directory application built with **React 19**, **TypeScript**, and **Vite**. This application fetches user data from an external API, provides offline support through **IndexedDB**, and features a premium UI designed with **Tailwind CSS v4**.

## 🚀 Features

- **Modern & Responsive UI**: Glassmorphism effects, smooth transitions, and a mobile-first design.
- **Offline Support**: Caches user data locally using [Dexie.js](https://dexie.org/) (IndexedDB wrapper) for instant loads and offline access.
- **User Management**:
  - View a grid of user cards with detailed information.
  - Delete individual users (removes from local cache).
  - "Refresh List" to clear cache and fetch fresh data from the API.
- **Dark Mode Support**: Fully adaptable color scheme for light and dark environments.
- **Performance Optimized**: Built with Vite for lightning-fast HMR and bundling.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: 
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Material UI](https://mui.com/) (Icons & Components)
- **State/Storage**:
  - React `useState`/`useEffect`
  - [Dexie.js](https://dexie.org/) (IndexedDB)
- **Linting**: ESLint

## 📦 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BM1-Tech-Task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory and add the API URL:
   ```env
   VITE_API_URL=https://randomuser.me/api/?results=50
   ```
   *(Note: The project uses the RandomUser.me API by default)*

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🏗️ Building for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Accessing the Deployed Version

The application is deployed and accessible at the following URL:

**[🔗 Insert Deployed Application Link Here]**

### Deployment Instructions (if deploying yourself)

This project can be easily deployed to platforms like **Vercel** or **Netlify**.

**Vercel:**
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts (Vite settings are usually detected automatically).

**Netlify:**
1. Drag and drop the `dist` folder (created after `npm run build`) to the Netlify Drop dashboard.
2. Or connect your Git repository and set the build command to `npm run build` and publish directory to `dist`.

## 📂 Project Structure

```
src/
├── components/      # UI Components (UserCard, LoadingSpinner)
├── db/              # Dexie Init & Schema Configuration
├── types/           # TypeScript Definitions
├── utils/           # Helper functions (Data Mapping)
├── App.tsx          # Main Application Component
└── main.tsx         # Entry Point
```

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

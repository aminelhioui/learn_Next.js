# Portfolio Next.js

Site portfolio construit avec Next.js (exemple éducatif).

Prerequis:
- Node.js 18+ et npm

Installer et démarrer en développement (PowerShell):

```powershell
cd "c:\Users\defaultuser0\Desktop\workshop_portfolio\next-portfolio"
npm install
npm run dev
```

Construire pour production:

```powershell
npm run build
npm start
```

Déploiement recommandé:
- Déployer sur Vercel (https://vercel.com) en connectant le repo Git ou en faisant `vercel`.

Notes:
- Le projet utilise `next/image` avec des images distantes (Unsplash). Si vous souhaitez utiliser des images locales, placez-les dans `public/images` et mettez à jour les chemins.
- L'exemple montre `getServerSideProps` sur la page d'accueil et `getStaticProps` pour la page `projects`.
# learn_Next.js

==========================================================
 TAILWIND CSS + MATERIAL UI (MUI) - REACT (VITE) SETUP GUIDE
==========================================================

Project folder: /Users/keshavkumar/Downloads/Reactjs/reactjs
Sab commands isi folder ke terminal me chalani hain.


----------------------------------------------------------
 STEP 0: Project run karna
----------------------------------------------------------
    npm install        (sirf pehli baar, ya jab node_modules na ho)
    npm run dev        (dev server start, browser me localhost link khulega)


----------------------------------------------------------
 STEP 1: TAILWIND CSS INSTALL (v4 + Vite)
----------------------------------------------------------
1) Package install karo:

    npm install tailwindcss @tailwindcss/vite

2) vite.config.js me plugin add karo:

    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
      plugins: [
        react(),
        tailwindcss(),
      ],
    })

3) src/index.css me sirf ye ek line likho:

    @import "tailwindcss";

4) index.css ko src/main.jsx me import karo (Vite template me
   pehle se hota hai):

    import './index.css'

5) Use karna (App.jsx me className me tailwind classes):

    <h1 className="text-3xl font-bold text-blue-600">Hello Tailwind</h1>

Note: Tailwind v4 me tailwind.config.js ya postcss config ki
zaroorat nahi hoti.


----------------------------------------------------------
 STEP 2: MATERIAL UI (MUI) INSTALL
----------------------------------------------------------
1) Core packages (MUI + Emotion styling engine):

    npm install @mui/material @emotion/react @emotion/styled

2) Icons chahiye to (optional):

    npm install @mui/icons-material

3) Use karna (App.jsx me):

    import Button from '@mui/material/Button'
    import DeleteIcon from '@mui/icons-material/Delete'

    function App() {
      return (
        <Button variant="contained" startIcon={<DeleteIcon />}>
          Delete
        </Button>
      )
    }

    export default App

4) (Optional) Roboto font - MUI ka default font. index.html ke
   <head> me add karo:

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
      rel="stylesheet"
    />


----------------------------------------------------------
 STEP 3: Tailwind aur MUI saath me use karna
----------------------------------------------------------
Dono ek hi component me chal sakte hain:

    <Button variant="contained" className="mt-4">Click</Button>

Agar MUI ke style Tailwind classes ko override kar rahe hon, to
Tailwind class ke aage "!" lagao, jaise: className="!mt-4 !bg-red-500"


----------------------------------------------------------
 INSTALLED PACKAGES (package.json se)
----------------------------------------------------------
    tailwindcss, @tailwindcss/vite
    @mui/material, @emotion/react, @emotion/styled
    @mui/icons-material


----------------------------------------------------------
 USEFUL LINKS
----------------------------------------------------------
Tailwind + Vite : https://tailwindcss.com/docs/installation/using-vite
MUI install     : https://mui.com/material-ui/getting-started/installation/
MUI components  : https://mui.com/material-ui/all-components/

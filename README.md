# MyShop — React E-Commerce (Day 2)

A beginner-friendly, frontend-only e-commerce app built with **React + Vite**.
Flow: **Products → Add to Cart (with quantities) → Cart → Place Order → Success**, plus an **Orders** page that lists past orders.

> Built with only: components, props, parent→child data flow, `useState`, and `useEffect`.

## How to run

You need **Node.js** installed (https://nodejs.org).

```bash
npm install     # downloads dependencies (creates node_modules)
npm run dev     # starts the dev server
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Other commands
```bash
npm run build     # builds for production into /dist
npm run preview   # preview the production build
```

## Project structure
```
shop-app/
├── public/
│   └── images/          ← product images (replace these placeholders with real photos)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Cart.jsx
│   │   ├── Orders.jsx
│   │   └── Success.jsx
│   ├── data/
│   │   └── products.js  ← static product list
│   ├── App.jsx          ← the "brain": all state + functions
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Replacing the product images
The pictures in `public/images/` are simple placeholders. To use real photos:
1. Drop your images into `public/images/` (keep names simple, lowercase, no spaces).
2. Update the `image` paths in `src/data/products.js` (paths start with `/`, e.g. `/images/mouse.jpg`).

## Note
Orders are stored in memory, so they reset when you refresh the page.
Adding a backend (Node + Express + MongoDB) later will make them permanent.

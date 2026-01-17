# 🌭 Ruta Callejera | Santiago Street Food Guide

> **A Premium, Editorial-Style Guide to Santiago's Best Street Food.**
> *Designed for Foodies, Tourists, and Investors.*

![Project Banner](https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2574&auto=format&fit=crop) *(Placeholder Image)*

## 📖 Overview

**Ruta Callejera** is a high-end web application designed to showcase the vibrant street food culture of Santiago, Chile. Unlike typical directory sites, this project adopts a **"Light Magazine" aesthetic**, utilizing sophisticated typography (Playfair Display), plenty of whitespace, and a curated user experience that mimics top-tier food publications like *Bon Appétit* or *The Infatuation*.

The goal is to elevate the perception of street food ("picadas") into a premium culinary experience, making this platform highly marketable to tourists and attractive to advertisers.

## ✨ Key Features

### 🎨 Premium Design System ("Light Magazine")
-   **Editorial Typography:** Headlines in **Playfair Display** (Serif) paired with **Plus Jakarta Sans** for modern readability.
-   **Clean UI:** A "Stone-50" warm white background replacing the amateurish "dark mode," creating an appetizing and clean environment.
-   **Glassmorphism & Soft Shadows:** Subtle interactions that feel expensive and polished.

### 🗺️ Interactive Discovery
-   **Leaflet Integration:** A fully custom-styled map that works seamlessly on mobile and desktop.
-   **Geolocation:** Users can find the nearest "*completo*" or "*sopaipilla*" with precision.

### 📱 Commercial & SEO Ready
-   **Monetization First:** Built-in `AdBanner` components styled to blend with the editorial content (not intrusive).
-   **SEO Optimized:** Semantic HTML5 structure, proper meta tags, and high-performance Core Web Vitals scores.
-   **Responsive:** flawless experience on iPhone, Android, and Desktop.

## 🛠️ Tech Stack

This project is built with the latest, most robust technologies available in 2026:

-   **Framework:** [Next.js 15+](https://nextjs.org/) (App/Pages Router hybrid ready)
-   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Using the latest engine for zero-runtime overhead)
-   **Map Engine:** [React Leaflet](https://react-leaflet.js.org/) + [Leaflet](https://leafletjs.com/)
-   **Icons:** [Lucide React](https://lucide.dev/) (Clean, consistent SVG icons)
-   **Fonts:** Google Fonts (`Playfair Display`, `Plus Jakarta Sans`)

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites
-   Node.js 18.17 or later
-   npm or pnpm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/fguzman-stack/ComidaCallejera.git
    cd ComidaCallejera
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:3000` to see the application.

## 📂 Project Structure

```bash
.
├── public/              # Static assets (images, icons)
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.js    # Premium navigation bar
│   │   ├── Footer.js    # Editorial footer with newsletter
│   │   ├── CardPuesto.js # The main food listing card
│   │   ├── Mapa.js      # Interactive map logic
│   │   └── AdBanner.js  # Styled ad container
│   ├── pages/
│   │   ├── index.js     # Homepage (Hero & Discovery)
│   │   ├── about.js     # Business/Investor pitch page
│   │   └── blog.js      # Editorial content & recipes
│   └── styles/
│       └── globals.css  # Global styles & Tailwind v4 config
└── README.md            # You are here
```

## 💼 Business & Monetization Model

This template is designed to be "Sold as a Service" or used as a niche affiliate site:

1.  **Google AdSense/Mediavine:** Pre-defined slots for high-CPM display ads.
2.  **Sponsored Listings:** "Picadas" can pay for "Featured" placement in the `puestos` list.
3.  **Affiliate Links:** Blog posts about "Best Food Tours" can include Viator/Airbnb Experience links.

## 🤝 Contributing

Contributions are welcome! If you have a favorite "picada" to add or a design improvement:

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Developed by FGuzman Stack**
*Premium Web Solutions*

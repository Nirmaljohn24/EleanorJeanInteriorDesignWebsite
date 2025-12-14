# ELEANOR JEAN - Interior Design Website

A modern, responsive interior design website built with React and Tailwind CSS, showcasing elegant design portfolios and services.

## 🚀 Features

- **Responsive Design** - Fully responsive layout that works seamlessly on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean and elegant design with smooth transitions and hover effects
- **Component-Based Architecture** - Modular React components for easy maintenance
- **Performance Optimized** - Built with Vite for fast development and optimized production builds
- **Interactive Elements** - Scroll-based header effects, hover animations, and smooth transitions

## 📋 Sections

- **Header** - Transparent header with scroll-based background and color changes
- **Hero** - Eye-catching hero section with background image
- **Introduction** - Brand introduction and mission statement
- **Services** - Showcase of design services (New Builds, Renovations, Design Consults)
- **About** - Founder/designer profile section
- **Testimonials** - Client testimonials with navigation
- **Featured Projects** - Highlighted project showcases
- **Blog** - Latest blog posts and design tips
- **Newsletter** - Email subscription form
- **Footer** - Comprehensive footer with navigation, social links, and gallery

## 🛠️ Tech Stack

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and dev server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Automatic vendor prefixing

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Steps


1. Install dependencies:
```bash
npm install
```



## 🚀 Running Development Server

To start the development server:

```bash
npm run dev
```



The application will be available at `http://localhost:5173` (or the next available port).

## 📦 Building for Production

To create a production build:

```bash
npm run build
```


The built files will be in the `dist` directory.



## 📁 Project Structure

```
InteriorTask/
├── public/
│   └── images/          # All image assets
├── src/
│   ├── components/      # React components
│   │   ├── About.jsx
│   │   ├── Blog.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Introduction.jsx
│   │   ├── Newsletter.jsx
│   │   ├── Services.jsx
│   │   └── Testimonial.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tailwind.config.cjs  # Tailwind configuration
├── vite.config.js       # Vite configuration
└── README.md
```

## 🎨 Customization

### Colors

Custom colors are defined in `tailwind.config.cjs`. The main brand colors include:
- `dark-brown` - Primary brand color
- `beige` - Background color for sections

### Images

All images are stored in `public/images/` and referenced using absolute paths starting with `/images/`.

### Components

Each section is a separate component in `src/components/`. You can easily modify, add, or remove sections by editing the `App.jsx` file.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

---

Made with ❤️ for MEDIAMAX

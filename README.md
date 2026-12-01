# Developer Portfolio — Abhishek Patel

A modern, responsive full-stack developer portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Motion**, featuring interactive sections, custom brand/tech icons, certificate previews with custom issuer logos, and a contact form with a **Node.js + Express + MySQL** backend and **Gmail compose** fallback.

## Features

- **Responsive UI & Dark Mode**: Clean layout with smooth scrolling navigation and dark/light theme support.
- **Certificates Showcase (`CertificatesSection`)**: Displays certificate previews, topics/tools, and custom issuer logos (such as `/images/P1.jpeg` for `cert-6`) alongside fallback icons.
- **Custom Tech & Brand Icons (`TechIcons`)**: Support for icons including Word, PowerPoint, Excel, VMware, ChatGPT, Gemini, Illustrator, and social links.
- **Contact Form (`ContactSection`)**:
  - Client-side validation for name, email, subject, and message.
  - Saves submitted messages to MySQL (`portfolio_db.contact_messages`) via `POST /api/contact`.
  - Clears form inputs upon submission while retaining draft data for **Open in Gmail** compose, and dismisses the ready banner once clicked.
  - Copy-to-clipboard email button, phone/location cards, social links, and an embedded Google Map of Thane, Maharashtra.
- **Footer (`Footer`)**: Custom brand logo (`/images/logo.png`), role details, quick navigation links, social links, and dynamic copyright year.

## Project Structure

```text
.
├── public/
│   └── images/
│       ├── logo.png
│       ├── P1.jpeg
│       └── q6.png
├── server/
│   └── server.js              # Express + MySQL API (optional backend)
├── src/
│   ├── components/
│   │   ├── CertificatesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── TechIcons.tsx
│   ├── data/
│   │   └── portfolio.ts
│   └── utils/
│       └── portfolioHelpers.ts
└── README.md

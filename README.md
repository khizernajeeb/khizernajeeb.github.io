# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive
- ⚡ Fast and optimized
- 🧪 Tested with Vitest
- 🎯 TypeScript for type safety
- 💅 Styled with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing

Run tests:

```bash
npm test
```

### Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## Project Structure

```
portfolio/
├── app/                  # Next.js app directory
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── types/               # TypeScript types
│   └── index.ts
├── __tests__/           # Test files
│   └── components/
└── public/              # Static assets
```

## Customization

Edit the following files to personalize your portfolio:

- `components/Hero.tsx` - Update your name and title
- `components/About.tsx` - Add your bio
- `components/Projects.tsx` - Add your projects
- `components/Skills.tsx` - List your skills
- `components/Footer.tsx` - Update social media links

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vitest](https://vitest.dev/) - Testing framework

## License

MIT License - feel free to use this template for your own portfolio!


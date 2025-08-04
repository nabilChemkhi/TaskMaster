# 3-Card Product Gallery

A modern, responsive product gallery built with React, TypeScript, and Tailwind CSS. Features a sleek dark/light theme toggle and smooth animations.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Product Cards**: Three featured products with images, descriptions, and pricing
- **Smooth Animations**: Fade-in effects and hover animations
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Type Safety**: Full TypeScript implementation

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- shadcn/ui component library
- Wouter for routing
- TanStack Query for state management
- Vite for development and building

### Backend
- Express.js with TypeScript
- Drizzle ORM with PostgreSQL
- Session management with connect-pg-simple

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5000`

## Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── lib/          # Utilities and configurations
│   │   └── hooks/        # Custom React hooks
├── server/               # Express backend
├── shared/               # Shared types and schemas
├── components.json       # shadcn/ui configuration
└── tailwind.config.ts    # Tailwind CSS configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Setup

The project uses PostgreSQL for data persistence. Make sure to set up your database connection in the environment variables.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.
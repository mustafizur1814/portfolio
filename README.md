# MD Mustafizur Rahman - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS for MD Mustafizur Rahman, NOC Engineer at Tele Exchange Limited.

## 🚀 Features

- **Modern Design**: Clean, professional design with light/dark mode toggle
- **Responsive**: Mobile-first design that works on all devices
- **Accessible**: Built with semantic HTML and ARIA attributes
- **Performance Optimized**: Fast loading with optimized images and code splitting
- **SEO Ready**: Proper meta tags and Open Graph support
- **Interactive**: Smooth scrolling, scroll spy navigation, and hover animations

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Build Tool**: Vite
- **Icons**: Lucide React
- **State Management**: React Query
- **Routing**: React Router
- **Form Handling**: React Hook Form with validation

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.tsx      # Navigation with scroll spy
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section with photo
│   ├── Experience.tsx  # Work experience timeline
│   ├── Projects.tsx    # Featured projects grid
│   ├── Skills.tsx      # Technical skills by category
│   ├── Education.tsx   # Academic background
│   ├── Contact.tsx     # Contact form and social links
│   └── Footer.tsx      # Footer with social links
├── data/
│   └── site.ts         # All website content and configuration
├── hooks/
│   ├── useTheme.ts     # Theme management hook
│   └── useScrollSpy.ts # Scroll spy functionality
└── pages/
    ├── Index.tsx       # Main portfolio page
    └── NotFound.tsx    # 404 page
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the website.

### Build for Production

```bash
pnpm run build
# or
npm run build
```

The built files will be in the `dist/` directory.

## 📝 Customizing Content

### Editing Profile Information

All website content is centralized in `src/data/site.ts`. You can easily modify:

- **Personal Information**: Name, title, bio, contact details
- **Experience**: Job history, responsibilities, skills
- **Projects**: Portfolio projects with descriptions and links
- **Skills**: Technical skills organized by categories
- **Education**: Academic background
- **Social Links**: LinkedIn, GitHub, email, etc.

### Example: Adding a New Project

```typescript
// In src/data/site.ts
export const projects: Project[] = [
  // ... existing projects
  {
    id: "new-project",
    title: "New Project Name",
    description: "Brief description of the project and its purpose.",
    technologies: ["React", "TypeScript", "Node.js"],
    githubUrl: "https://github.com/username/project",
    demoUrl: "https://project-demo.com"
  }
];
```

### Example: Adding a New Skill Category

```typescript
// In src/data/site.ts
export const skills: Skill[] = [
  // ... existing categories
  {
    category: "New Category",
    items: ["Skill 1", "Skill 2", "Skill 3"]
  }
];
```

## 🎨 Customizing Design

### Colors

The website uses a carefully selected color palette. To modify colors, edit the Tailwind configuration:

- Primary: Indigo (`indigo-600`, `indigo-700`)
- Neutrals: Slate/Gray (`slate-50`, `gray-900`)
- Accent: Purple for gradients

### Typography

- Primary font: Inter (system fallback)
- Headings: Bold weights (600-700)
- Body text: Regular weight (400)

### Components

All components are built with Tailwind CSS and shadcn/ui. You can:

- Modify component styles by editing the respective `.tsx` files
- Add new shadcn/ui components using their CLI
- Create custom components following the existing patterns

## 📱 Responsive Design

The website is built mobile-first with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

Dark mode is implemented using:

- CSS custom properties for theme colors
- `useTheme` hook for state management
- System preference detection
- Persistent user preference storage

## 🔧 Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build
- `pnpm run lint` - Run ESLint
- `pnpm run lint:fix` - Fix ESLint issues

## 📦 Deployment

The website can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Use GitHub Actions
- **AWS S3**: Upload the `dist/` folder

### Environment Variables

No environment variables are required for basic functionality. For advanced features like contact form backend integration, you may need to add:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

**MD Mustafizur Rahman**
- Email: mustafizur.rahman@example.com
- LinkedIn: [linkedin.com/in/md-mustafizur-rahman](https://linkedin.com/in/md-mustafizur-rahman)
- GitHub: [github.com/mustafizur-rahman](https://github.com/mustafizur-rahman)

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
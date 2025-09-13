# Network Engineer Portfolio

A modern, professional portfolio website for Alex Chen, a Network Engineer with extensive cybersecurity experience. Built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout optimized for all devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Professional Sections**:
  - Hero section with professional headshot
  - About section with skills and bio
  - Experience timeline with detailed roles
  - Certifications showcase
  - GitHub projects with descriptions
  - Contact form and social links
- **CV Download**: Prominent CV download functionality
- **Modern UI**: Clean, professional design with smooth animations

## Technologies Used

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Theme**: Custom dark/light mode implementation

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── About.tsx            # About section
│   ├── Certifications.tsx   # Certifications showcase
│   ├── Contact.tsx          # Contact form and info
│   ├── Experience.tsx       # Professional experience timeline
│   ├── GitHubProjects.tsx   # GitHub projects showcase
│   ├── Hero.tsx             # Hero section
│   ├── Navigation.tsx       # Navigation component
│   └── ThemeProvider.tsx    # Theme context provider
├── public/
│   └── cv/                  # CV files
├── tailwind.config.js       # Tailwind configuration
└── package.json
```

## Customization

### Personal Information
Update the following files with your personal information:
- `components/Hero.tsx` - Hero section content
- `components/About.tsx` - Bio and skills
- `components/Experience.tsx` - Professional experience
- `components/Certifications.tsx` - Certifications
- `components/GitHubProjects.tsx` - GitHub projects
- `components/Contact.tsx` - Contact information

### Images
Replace the placeholder images in the `components/` files with your own professional photos.

### CV
Place your CV PDF file in the `public/cv/` directory and update the download links in the components.

### Colors and Styling
Modify `tailwind.config.js` to customize the color scheme and design tokens.

## Deployment

This project can be deployed to various platforms:

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` directory to Netlify

### Other Platforms
The project can be deployed to any platform that supports Next.js applications.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or support, please contact [alex.chen@email.com](mailto:alex.chen@email.com)

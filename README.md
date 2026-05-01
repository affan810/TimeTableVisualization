# Course Timetable Pro 📅

A modern, high-performance web application for visualizing and managing academic course schedules. Built with React, Vite, and Tailwind CSS v4.

## 🚀 Deployment on Vercel

To deploy this project on Vercel, follow these steps:

1.  **Connect GitHub**: Go to [vercel.com](https://vercel.com) and click "Add New" > "Project".
2.  **Import Repository**: Select your `TimeTableVisualization` repository.
3.  **Configure Project**: Vercel should auto-detect the Vite framework. If not, use these settings:
    - **Framework Preset**: `Vite`
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`
    - **Install Command**: `npm install`
4.  **Deploy**: Click "Deploy".

Your application will be live at a `.vercel.app` URL immediately.

## ✨ Features

- **Automated Timetable Logic**: Pre-loaded with TI-2026-27 elective courses.
- **Visual Clash Detection**: Automatic red highlighting for overlapping sessions.
- **Premium UI**: Dark mode support, glassmorphism, and smooth animations.
- **Mobile Responsive**: Works beautifully on all devices.

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📝 Configuration
The default timetable is located at `public/timetable.xlsx`. The application is configured to parse this file automatically on load using a custom parser tailored for this specific spreadsheet format.

---
**Made with Hate by ITUS**

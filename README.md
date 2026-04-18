# 🏥 SGVP Hospital Dashboard

A modern, professional hospital management dashboard built with React, Material UI, and Recharts. This application provides real-time monitoring and management interfaces for various hospital departments, including ER, ICU, Pharmacy, and Labs.

![Hospital Dashboard](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MUI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## ✨ Features

- **Department-Specific Dashboards**: Custom interfaces for Emergency Room (ER), Intensive Care Unit (ICU), Pharmacy, and Laboratories.
- **Healthink Overview**: A comprehensive summary dashboard showing key hospital metrics at a glance.
- **Real-time Visualization**: Data-driven charts and widgets using Recharts for patient tracking and resource management.
- **Schedule Management**: Interactive scheduling system for appointments and procedures.
- **Medical History**: Detailed tracking of patient history and clinical records.
- **Activity Monitoring**: Real-time logging of hospital activities and staff movements.
- **Responsive Design**: Fully responsive layout optimized for clinical workstations and tablets.

## 🛠 Tech Stack

- **Frontend**: React.js
- **Styling**: Material UI (MUI), Vanilla CSS
- **Routing**: React Router
- **Charts**: Recharts
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/1mrajeevranjan/SGVP-Hospital-Dashboard.git
   cd SGVP-Hospital-Dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
The build artifacts will be stored in the `build/` directory.

## 📂 Project Structure

```text
src/
├── components/
│   ├── charts/      # Reusable chart components
│   ├── dashboards/  # Department-specific dashboard layouts
│   ├── layout/      # Sidebar, Header, and Main Layout
│   ├── pages/       # Schedule, History, and Activity pages
│   └── widgets/     # Small data widgets and cards
├── mockData.js      # Data source for demonstration
├── App.js           # Routing and core logic
└── index.js         # Entry point
```

## 🌐 Deployment

This project is configured for seamless deployment on **Vercel**. Any push to the main branch will trigger an automatic build and deployment.

## 📄 License

This project is private and intended for SGVP Hospital internal use.

---
Built with ❤️ by [Rajeev Ranjan](https://github.com/1mrajeevranjan)

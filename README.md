# Luxero | Automotive Intelligence Platform

Luxero is a high-fidelity, premium dashboard suite designed for luxury automotive brands. It provides deep insights into sales performance, dealership activity, and customer loyalty through a sophisticated obsidian-theme interface.

## 🌟 Features

### 1. Performance Overview Dashboard
- **Real-time Sales Tracking**: Monitor high-value transactions across models (Phantom X, Seraphim, Celestial G6).
- **Financial Analytics**: In-depth metrics for financing penetration and leasing ratios.
- **Revenue Stream Visualization**: Interactive area charts with gold-gradient aesthetics.
- **Dealer Benchmarking**: Global ranking and activity tracking across showroom networks.

### 2. Client Experience Dashboard
- **VIP Segmentation**: Targeted analytics for Ultra HNWI, Legacy Elite, and Emergent Affluent segments.
- **Campaign ROI**: Scatter analysis of luxury marketing events (Monaco, Dubai, etc.).
- **High-Value Engagement Table**: Real-time tracking of client intent scores and bespoke next steps.
- **Loyalty Metrics**: Active membership count, average Customer Lifetime Value (CLV), and Net Promoter Score (NPS).

### 3. Intelligence Export
- **Instant PDF Reports**: Generate and download high-resolution PDF reports of the active dashboard view with a single click.
- **Formatted Outputs**: Maintains premium styling and chart fidelity in exported documents.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Visualizations**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: Vanilla CSS + [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Exporting**: [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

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

### Build
Generate a production-ready bundle:
```bash
npm run build
```

## 📐 Project Structure

```text
src/
├── components/          # Dashboard views and Sidebar
├── utils/               # PDF generation logic
├── App.jsx              # Main layout and routing
├── index.css            # Global luxury design system & theme
└── main.jsx             # Entry point
```

## 🎨 Design Philosophy
Luxero adheres to a "Sophistication First" design philosophy:
- **Obsidian Theme**: Deep charcoal and black backgrounds to reduce eye strain and emphasize gold accents.
- **Glassmorphism**: Subtle backdrop blurs and semi-transparent layers for depth.
- **Micro-interactions**: Smooth transitions and hover states to enhance the premium feel.

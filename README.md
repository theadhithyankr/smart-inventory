# Smart Inventory System 📦

A modern, full-stack inventory management system built with a high-performance **Laravel** backend API and a slick, interactive **React + TypeScript** frontend dashboard.

![Smart Inventory Demo](demo.webp)

## ✨ Features

-   **📊 Real-Time Dashboard:** Monitor total inventory count, low stock items, and overall stock value at a glance.
-   **📥 Outbound & Inbound Tracking:** Record and log stock-in and stock-out movements with custom notes/locations.
-   **📝 Inventory Management:** Create, list, search, and delete items from your inventory.
-   **⏳ Audit History:** A slide-out panel displays the detailed transaction history/movements for each item.
-   **⚠️ Low Stock Alerts:** Visual warning cues and status cards notify you when items fall below their custom threshold.
-   **🎨 Premium UI/UX:** Built with Tailwind CSS, Lucide icons, glassmorphism elements, and smooth micro-animations.

---

## 🛠️ Tech Stack

### Backend
-   **Framework:** Laravel (PHP 8.2+)
-   **Database:** SQLite (efficient, zero-config local storage)
-   **API:** RESTful endpoints for items, low-stock filter, and movements history.

### Frontend
-   **Framework:** React 19 + TypeScript
-   **Build Tool:** Vite
-   **Styling:** Tailwind CSS (v4)
-   **Animations:** Motion (Framer Motion)
-   **Icons:** Lucide React

---

## 🚀 Getting Started

Follow these steps to run both the Laravel backend and the React frontend locally.

### Prerequisites
-   PHP 8.2+ installed on your system.
-   Composer installed.
-   Node.js (v18+) and npm.

### 1. Setup Backend
1. Clone the repository and navigate to the project root directory.
2. Install PHP dependencies:
    ```bash
    composer install
    ```
3. Copy environment configuration and generate the application key:
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```
4. Run migrations to create the SQLite database schema:
    ```bash
    php artisan migrate
    ```
5. Start the Laravel development server:
    ```bash
    php artisan serve
    ```
    *The API will run on `http://127.0.0.1:8000`.*

### 2. Setup Frontend UI
1. Navigate to the frontend directory:
    ```bash
    cd smartinventory-ui
    ```
2. Install JavaScript packages:
    ```bash
    npm install
    ```
3. Run the Vite development server:
    ```bash
    npm run dev
    ```
    *The frontend will run on `http://localhost:3000`.*

---

## 📸 Demo Operations

1. **Dashboard KPIs:** Automatically updates cards for Total Items, Out of Stock, Low Stock, and Total Value.
2. **Create New Item:** Click the "New Item" button, input name, SKU, initial stock, and low stock threshold.
3. **Record Movement:** Click the "Stock In/Out" action next to any item, select type (Inbound/Outbound), quantity, and reason.
4. **View History:** Open the slide-out history panel on any item row to check the list of past changes.

# Smart Inventory

Smart Inventory is a full-stack inventory tracking system for managing stock items, warehouse locations, and inbound/outbound movement history. It uses a Laravel API for inventory rules and persistence, with a React dashboard for day-to-day stock operations.

![Smart Inventory demo](demo.webp)

## About

The project models a simple warehouse workflow: create inventory items, assign each item a unique SKU, track its current stock level and location, and record every stock movement as an audit trail. The Laravel backend owns the business rules, including request validation, unique SKU enforcement, low-stock filtering, and protection against outbound movements that exceed available stock.

This makes the app useful as both a practical inventory demo and a compact Laravel portfolio project. It shows how a REST API, Eloquent models, migrations, and a separate frontend can work together in a real CRUD workflow.

## Features

- Inventory item management with name, SKU, stock count, and warehouse location
- Unique SKU validation when creating new items
- Inbound and outbound stock movement tracking
- Guard against outbound movement when stock is insufficient
- Movement history for each item
- Global movement log with related item data
- Low-stock endpoint for items below the configured threshold
- SQLite-backed local setup for quick development and demos
- React + TypeScript dashboard served separately from the Laravel API

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Laravel 13, PHP 8.3 |
| API | Laravel routing, controllers, validation, JSON responses |
| Database | SQLite, Laravel migrations |
| ORM | Eloquent models and relationships |
| Frontend | React 19, TypeScript, Vite |
| Styling/UI | Tailwind CSS 4, Lucide React, Motion |

## Architecture

The backend is centered around two domain models:

| Model | Purpose |
| --- | --- |
| `Item` | Stores inventory item data: name, SKU, stock, and location |
| `Movement` | Stores stock changes for an item: quantity, type, and location |

`Item` has many `Movement` records, and each `Movement` belongs to one `Item`. The movements table uses a foreign key with cascade delete, so deleting an item also removes its related movement records.

The main API logic lives in `ItemController`. It handles inventory listing, item creation, deletion, low-stock filtering, movement history, and stock updates.

## API Reference

Base URL when running locally:

```text
http://127.0.0.1:8000/api
```

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/inventory` | List all inventory items |
| `GET` | `/inventory/low-stock` | List items with stock below 5 |
| `POST` | `/inventory` | Create a new inventory item |
| `DELETE` | `/inventory/{id}` | Delete an inventory item |
| `GET` | `/movements` | List all stock movements with related item data |
| `GET` | `/inventory/{id}/movements` | List movement history for one item |
| `POST` | `/inventory/{id}/movement` | Record an inbound or outbound stock movement |

### Create Item

```http
POST /api/inventory
Content-Type: application/json

{
  "name": "Wireless Mouse",
  "sku": "WM-001",
  "stock": 25,
  "location": "Warehouse A"
}
```

Validation rules:

- `name` is required
- `sku` is required and must be unique
- `stock` is required and must be a non-negative integer
- `location` is required

### Record Stock Movement

```http
POST /api/inventory/1/movement
Content-Type: application/json

{
  "quantity": 5,
  "type": "outbound",
  "location": "Dispatch Bay"
}
```

Allowed movement types:

- `inbound` increases stock
- `outbound` decreases stock

If an outbound request asks for more stock than the item has available, the API returns an error instead of creating the movement.

## Getting Started

### Prerequisites

- PHP 8.3+
- Composer
- Node.js 18+
- npm

### Backend Setup

```bash
git clone https://github.com/theadhithyankr/smart-inventory.git
cd smart-inventory
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

The Laravel API will run at:

```text
http://127.0.0.1:8000
```

### Frontend Setup

In a second terminal:

```bash
cd smartinventory-ui
npm install
npm run dev
```

The React dashboard will run at:

```text
http://localhost:3000
```

## Laravel Concepts Demonstrated

- REST API routing in `routes/api.php`
- Controller-based request handling
- Server-side validation with `$request->validate()`
- Eloquent models and relationships
- Mass assignment protection with `$fillable`
- Database schema management through migrations
- Foreign key constraints and cascade deletes
- JSON API responses with appropriate status codes
- Business rule enforcement before database writes

## Project Structure

```text
smart-inventory/
├── app/
│   ├── Http/Controllers/ItemController.php
│   └── Models/
│       ├── Item.php
│       └── Movement.php
├── database/migrations/
│   ├── *_create_items_table.php
│   └── *_create_movements_table.php
├── routes/
│   ├── api.php
│   └── web.php
├── smartinventory-ui/
│   └── package.json
└── README.md
```

## Why This Project Matters

Smart Inventory is intentionally small, but it covers the core parts of a production-style Laravel workflow: validated input, normalized data, relationships, API endpoints, business rules, and a separate frontend consuming the backend. It is a clean base for adding authentication, role-based access, reports, barcode scanning, purchase orders, or multi-warehouse support.

## License

MIT

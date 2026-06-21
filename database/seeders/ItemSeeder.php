<?php

namespace Database\Seeders;

use App\Models\Item;
use Illuminate\Database\Seeder;

class ItemSeeder extends Seeder
{
    public function run(): void
    {
        Item::create([
            'name' => 'Laptop ThinkPad X1',
            'sku' => 'LAP-TP-X1-001',
            'stock' => 25,
            'location' => 'Warehouse A',
        ]);

        Item::create([
            'name' => 'Wireless Mouse MX Master',
            'sku' => 'MOU-MX-002',
            'stock' => 100,
            'location' => 'Warehouse B',
        ]);

        Item::create([
            'name' => 'USB-C Hub 7-in-1',
            'sku' => 'USB-HUB-7-003',
            'stock' => 3,
            'location' => 'Warehouse A',
        ]);

        Item::create([
            'name' => 'Mechanical Keyboard Keychron K2',
            'sku' => 'KEY-KC-K2-004',
            'stock' => 15,
            'location' => 'Warehouse A',
        ]);

        Item::create([
            'name' => '4K Monitor Dell UltraSharp',
            'sku' => 'MON-DELL-4K-005',
            'stock' => 2,
            'location' => 'Warehouse C',
        ]);
    }
}

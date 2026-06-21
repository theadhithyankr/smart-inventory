<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Movement;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    public function index()
    {
        return response()->json(Item::all(), 200);
    }

    public function lowStock()
    {
        $items = Item::where('stock', '<', 5)->get();
        return response()->json($items, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'sku' => 'required|string|unique:items,sku',
            'stock' => 'required|integer|min:0',
            'location' => 'required|string',
        ]);

        $item = Item::create($request->all());
        return response()->json($item, 201);
    }

    public function allMovements()
    {
        return response()->json(Movement::with('item')->latest()->get(), 200);
    }

    public function movements($id)
    {
        $item = Item::findOrFail($id);
        return response()->json($item->movements, 200);
    }

    public function destroy($id)
    {
        $item = Item::findOrFail($id);
        $item->delete();
        return response()->json(['message' => 'Item deleted successfully'], 200);
    }

    public function updateStock(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
            'type' => 'required|in:inbound,outbound',
            'location' => 'required|string'
        ]);

        $item = Item::findOrFail($id);

        if ($request->type === 'inbound') {
            $item->stock += $request->quantity;
        } else {
            if ($item->stock < $request->quantity) {
                return response()->json(['error' => 'Insufficient stock balance'], 400);
            }
            $item->stock -= $request->quantity;
        }

        $item->location = $request->location;
        $item->save();

        Movement::create([
            'item_id' => $item->id,
            'quantity' => $request->quantity,
            'type' => $request->type,
            'location' => $request->location,
        ]);

        return response()->json([
            'message' => 'Stock updated successfully',
            'item' => $item
        ], 200);
    }
}

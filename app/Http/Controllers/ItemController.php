<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    public function index()
    {
        return response()->json(Item::all(), 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function updateStock(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer',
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

        return response()->json([
            'message' => 'Stock updated successfully',
            'item' => $item
        ], 200);
    }

    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Item $item)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Item $item)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Item $item)
    {
        //
    }
}

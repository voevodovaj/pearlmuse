<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Favorite;
use Illuminate\Support\Facades\Auth;


class FavoriteController extends Controller
{
    public function addProductToFavorite(Product $product)
    {
        Favorite::firstOrCreate([
            'user_id' => Auth::id(),
            'product_id' => $product->id
        ]);

        return response()->json(['success' => true]);
    }

    public function removeProductFromFavorite(Product $product)
    {
        Favorite::where('user_id', Auth::id())
            ->where('product_id', $product->id)
            ->delete();

        return response()->json(['success' => true]);
    }

    public function getIndex()
    {
        $favorites = Favorite::where('user_id', Auth::id())
            ->with('product')
            ->get();

        return view('favorites', compact('favorites'));
    }
}

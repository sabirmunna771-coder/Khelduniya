<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;

class CategoryController extends Controller
{
    /** GET /api/v1/categories */
    public function index(): JsonResponse
    {
        $categories = Category::query()
            ->withCount(['games' => fn ($q) => $q->live()])
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $categories]);
    }
}

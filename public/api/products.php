<?php

declare(strict_types=1);

require __DIR__ . '/../../backend/lib.php';

// GET /api/products.php?q=<search term>
$products = loadProducts();
$query = trim($_GET['q'] ?? '');

if ($query !== '') {
    $products = array_filter(
        $products,
        fn(array $product) => stripos($product['name'], $query) !== false
    );
}

jsonResponse(array_values($products));

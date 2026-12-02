<?php

declare(strict_types=1);

require __DIR__ . '/../../backend/lib.php';

// POST /api/orders.php  Body: {"items": [{"productId": 1, "quantity": 2}, ...]}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

// Read the JSON request body (not $_POST – the frontend sends JSON)
$body = json_decode(file_get_contents('php://input'), true);
$items = $body['items'] ?? [];

if (count($items) == 0) {
    //TODO create right response add case to api. Ticket CANTEEN-105
    jsonResponse('test', 422);
}

$productsById = array_column(loadProducts(), null, 'id');
$total = 0;

foreach ($items as $item) {
    $product = $productsById[$item['productId']] ?? null;
    if ($product === null) {
        jsonResponse(['error' => 'Unknown product.'], 422);
    }
    $total += lineTotal($product['price'], (int) $item['quantity']);
}

$orders = loadOrders();
$order = [
    'id' => count($orders) + 1,
    'items' => $items,
    'total' => $total,
    'pickupDate' => (new DateTimeImmutable('tomorrow 12:00'))->format(DATE_ATOM),
    'createdAt' => (new DateTimeImmutable())->format(DATE_ATOM),
];
$orders[] = $order;
saveOrders($orders);

jsonResponse($order, 201);

<?php

declare(strict_types=1);

date_default_timezone_set('Europe/Berlin');

const DATA_DIR = __DIR__ . '/../data';

/**
 * Loads all products. Prices are in cents.
 *
 * @return list<array{id: int, name: string, price: int}>
 */
function loadProducts(): array
{
    $json = file_get_contents(DATA_DIR . '/products.json');

    return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
}

/**
 * Line total in cents including the "3 for 2" promotion
 * (for every 3 items of the same product, 1 is free).
 */
function lineTotal(int $price, int $quantity): int
{
    $freeItems = intdiv($quantity, 3);

    return ($quantity - $freeItems) * $price;
}

function loadOrders(): array
{
    $file = DATA_DIR . '/orders.json';
    if (!file_exists($file)) {
        return [];
    }

    return json_decode(file_get_contents($file), true, flags: JSON_THROW_ON_ERROR);
}

function saveOrders(array $orders): void
{
    file_put_contents(
        DATA_DIR . '/orders.json',
        json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
    );
}

function jsonResponse(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

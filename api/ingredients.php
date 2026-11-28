<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];
$allowedUnits = ['kg', 'L', 'pc', 'pack'];

if ($method === 'GET') {
    send_json(200, ['ingredients' => fetch_bootstrap_payload($pdo)['ingredients']]);
}

$body = read_json_body();

if ($method === 'POST') {
    $name = trim((string) ($body['name'] ?? ''));
    $price = isset($body['pricePerUnit']) ? (float) $body['pricePerUnit'] : 0;
    $unit = (string) ($body['baseUnit'] ?? 'kg');

    if ($name === '' || mb_strlen($name) > 120 || $price <= 0 || !in_array($unit, $allowedUnits, true)) {
        send_json(400, ['error' => 'Provide a valid ingredient name, positive price, and unit.']);
    }

    $slugBase = preg_replace('/[^a-z0-9]+/', '_', strtolower($name));
    $slug = trim((string) $slugBase, '_');
    if ($slug === '') {
        $slug = 'ingredient';
    }
    $slug .= '_' . time();

    $stmt = $pdo->prepare('INSERT INTO ingredients (slug, name, price_per_unit, base_unit, cup_grams, tsp_grams) VALUES (?, ?, ?, ?, 160.00, 4.50)');
    $stmt->execute([$slug, $name, $price, $unit]);

    send_json(201, [
        'ok' => true,
        'ingredient' => [
            'id' => $slug,
            'name' => $name,
            'pricePerUnit' => $price,
            'baseUnit' => $unit,
            'cupGrams' => 160.0,
            'tspGrams' => 4.5,
        ],
    ]);
}

if ($method === 'PUT') {
    $slug = trim((string) ($body['id'] ?? ''));
    $name = trim((string) ($body['name'] ?? ''));
    $price = isset($body['pricePerUnit']) ? (float) $body['pricePerUnit'] : 0;
    $unit = (string) ($body['baseUnit'] ?? 'kg');

    if ($slug === '' || $name === '' || mb_strlen($name) > 120 || $price <= 0 || !in_array($unit, $allowedUnits, true)) {
        send_json(400, ['error' => 'Invalid ingredient update payload.']);
    }

    $stmt = $pdo->prepare('UPDATE ingredients SET name = ?, price_per_unit = ?, base_unit = ? WHERE slug = ?');
    $stmt->execute([$name, $price, $unit, $slug]);

    send_json(200, ['ok' => true]);
}

if ($method === 'DELETE') {
    $slug = trim((string) ($body['id'] ?? ''));
    if ($slug === '') {
        send_json(400, ['error' => 'Ingredient ID is required.']);
    }

    $stmt = $pdo->prepare('DELETE FROM ingredients WHERE slug = ?');
    $stmt->execute([$slug]);
    send_json(200, ['ok' => true]);
}

send_json(405, ['error' => 'Method not allowed.']);

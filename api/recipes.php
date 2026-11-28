<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    send_json(200, ['recipes' => fetch_bootstrap_payload($pdo)['recipes']]);
}

if ($method !== 'POST') {
    send_json(405, ['error' => 'Method not allowed.']);
}

$body = read_json_body();
$name = trim((string) ($body['name'] ?? ''));
$yieldLabel = trim((string) ($body['yieldLabel'] ?? '1 batch'));
$hours = isset($body['hours']) ? (float) $body['hours'] : 1.0;
$items = $body['items'] ?? [];

if ($name === '' || mb_strlen($name) > 150 || $hours <= 0 || !is_array($items) || count($items) === 0) {
    send_json(400, ['error' => 'Provide a valid recipe name, positive hours, and at least one ingredient.']);
}

$allowedUnits = ['cups', 'tsp', 'tbsp', 'kg', 'g', 'L', 'mL', 'pc', 'pack'];
$slug = 'recipe-' . time();

$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare('INSERT INTO recipes (slug, name, yield_label, art_key, hours) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$slug, $name, $yieldLabel !== '' ? $yieldLabel : '1 batch', 'custom', $hours]);
    $recipeId = (int) $pdo->lastInsertId();

    $itemStmt = $pdo->prepare('INSERT INTO recipe_items (recipe_id, ingredient_slug, amount, unit) VALUES (?, ?, ?, ?)');
    foreach ($items as $item) {
        if (!is_array($item)) {
            continue;
        }
        $ingSlug = trim((string) ($item['ingredientId'] ?? ''));
        $amount = isset($item['amount']) ? (float) $item['amount'] : 0;
        $unit = (string) ($item['unit'] ?? 'cups');
        if ($ingSlug !== '' && $amount > 0 && in_array($unit, $allowedUnits, true)) {
            $itemStmt->execute([$recipeId, $ingSlug, $amount, $unit]);
        }
    }

    $pdo->commit();
    send_json(201, ['ok' => true, 'id' => $slug]);
} catch (Throwable $e) {
    $pdo->rollBack();
    send_json(500, ['error' => 'Failed to save recipe to MySQL.']);
}

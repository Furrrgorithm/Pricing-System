<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    send_json(200, ['history' => fetch_bootstrap_payload($pdo)['history']]);
}

if ($method !== 'POST') {
    send_json(405, ['error' => 'Method not allowed.']);
}

$body = read_json_body();
$dateLabel = trim((string) ($body['dateLabel'] ?? ''));
$orderName = trim((string) ($body['orderName'] ?? ''));
$customerNote = trim((string) ($body['customerNote'] ?? ''));
$hours = isset($body['hours']) ? (float) $body['hours'] : 0;
$laborRate = isset($body['laborRate']) ? (float) $body['laborRate'] : 0;
$marginPercent = isset($body['marginPercent']) ? (float) $body['marginPercent'] : 0;
$ingredientCost = isset($body['ingredientCost']) ? (float) $body['ingredientCost'] : 0;
$laborCost = isset($body['laborCost']) ? (float) $body['laborCost'] : 0;
$baseCost = isset($body['baseCost']) ? (float) $body['baseCost'] : 0;
$sellingPrice = isset($body['sellingPrice']) ? (float) $body['sellingPrice'] : 0;
$items = $body['items'] ?? [];

if ($dateLabel === '' || $orderName === '' || !is_array($items)) {
    send_json(400, ['error' => 'Provide valid order date, order name, and breakdown items.']);
}

$orderCode = 'ord-' . time();

$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare(
        'INSERT INTO orders (order_code, date_label, order_name, customer_note, hours, labor_rate, margin_percent, ingredient_cost, labor_cost, base_cost, selling_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $orderCode,
        $dateLabel,
        $orderName,
        $customerNote,
        $hours,
        $laborRate,
        $marginPercent,
        $ingredientCost,
        $laborCost,
        $baseCost,
        $sellingPrice,
    ]);
    $orderId = (int) $pdo->lastInsertId();

    $itemStmt = $pdo->prepare('INSERT INTO order_items (order_id, ingredient_name, qty_label, unit_basis, cost) VALUES (?, ?, ?, ?, ?)');
    foreach ($items as $item) {
        if (!is_array($item)) {
            continue;
        }
        $ingName = trim((string) ($item['name'] ?? ''));
        $qtyLabel = trim((string) ($item['qtyLabel'] ?? ''));
        $unitBasis = trim((string) ($item['unitBasis'] ?? ''));
        $cost = isset($item['cost']) ? (float) $item['cost'] : 0;
        if ($ingName !== '') {
            $itemStmt->execute([$orderId, $ingName, $qtyLabel, $unitBasis, $cost]);
        }
    }

    $pdo->commit();
    send_json(201, ['ok' => true, 'id' => $orderCode]);
} catch (Throwable $e) {
    $pdo->rollBack();
    send_json(500, ['error' => 'Failed to save order report to MySQL.']);
}

<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'POST' && $method !== 'PUT') {
    send_json(405, ['error' => 'Method not allowed.']);
}

$body = read_json_body();
$laborRate = isset($body['laborRate']) ? (float) $body['laborRate'] : 0;
$defaultMargin = isset($body['defaultMargin']) ? (float) $body['defaultMargin'] : -1;

if ($laborRate <= 0 || $defaultMargin < 0 || $defaultMargin > 300) {
    send_json(400, ['error' => 'Provide a valid positive labor rate and margin percentage (0-300).']);
}

$pdo = get_pdo();
$stmt = $pdo->prepare('UPDATE settings SET labor_rate = ?, default_margin = ? WHERE id = 1');
$stmt->execute([$laborRate, $defaultMargin]);

send_json(200, [
    'ok' => true,
    'laborRate' => $laborRate,
    'defaultMargin' => $defaultMargin,
]);

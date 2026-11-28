<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    send_json(405, ['error' => 'Method not allowed.']);
}

$pdo = get_pdo();
send_json(200, fetch_bootstrap_payload($pdo));

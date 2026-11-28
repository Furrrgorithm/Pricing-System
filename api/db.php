<?php
declare(strict_types=1);

function send_json(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        send_json(400, ['error' => 'Invalid JSON request payload.']);
    }
    return $decoded;
}

function get_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $cfg = require __DIR__ . '/config.php';
    $host = (string) ($cfg['host'] ?? '127.0.0.1');
    $port = (int) ($cfg['port'] ?? 3306);
    $dbname = (string) ($cfg['dbname'] ?? 'tinys_cake_pricing');
    $user = (string) ($cfg['user'] ?? 'root');
    $pass = (string) ($cfg['pass'] ?? '');

    if (!preg_match('/^[a-zA-Z0-9_]+$/', $dbname)) {
        send_json(500, ['error' => 'Invalid database configuration.']);
    }

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    try {
        $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";
        $pdo = new PDO($dsn, $user, $pass, $options);
        ensure_schema_initialized($pdo);
        return $pdo;
    } catch (PDOException $e) {
        // Attempt first-run database creation on XAMPP if database does not exist yet
        if ((int) $e->getCode() === 1049 || strpos($e->getMessage(), 'Unknown database') !== false) {
            try {
                $serverDsn = "mysql:host={$host};port={$port};charset=utf8mb4";
                $serverPdo = new PDO($serverDsn, $user, $pass, $options);
                $serverPdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbname}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
                $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";
                $pdo = new PDO($dsn, $user, $pass, $options);
                ensure_schema_initialized($pdo);
                return $pdo;
            } catch (PDOException $inner) {
                send_json(500, ['error' => 'Unable to initialize MySQL database. Verify XAMPP MySQL is running.']);
            }
        }
        send_json(500, ['error' => 'Database connection failed. Verify XAMPP MySQL is running.']);
    }
}

function ensure_schema_initialized(PDO $pdo): void
{
    $stmt = $pdo->query("SHOW TABLES LIKE 'settings'");
    $exists = $stmt !== false && $stmt->fetchColumn() !== false;
    if ($exists) {
        return;
    }

    $sqlFile = dirname(__DIR__) . '/database.sql';
    if (!is_file($sqlFile)) {
        send_json(500, ['error' => 'database.sql schema file not found.']);
    }

    $sqlContent = file_get_contents($sqlFile);
    if ($sqlContent === false) {
        send_json(500, ['error' => 'Unable to read database.sql schema file.']);
    }

    // Strip single-line comments and CREATE DATABASE / USE lines when executing against active DB
    $lines = preg_split('/\R/', $sqlContent) ?: [];
    $filtered = [];
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || strpos($trimmed, '--') === 0) {
            continue;
        }
        if (stripos($trimmed, 'CREATE DATABASE') === 0 || stripos($trimmed, 'CHARACTER SET') === 0 || stripos($trimmed, 'COLLATE') === 0 || stripos($trimmed, 'USE `') === 0) {
            continue;
        }
        $filtered[] = $line;
    }

    $statements = array_filter(array_map('trim', explode(';', implode("\n", $filtered))));
    foreach ($statements as $statement) {
        $pdo->exec($statement);
    }
}

function fetch_bootstrap_payload(PDO $pdo): array
{
    $settingsRow = $pdo->query('SELECT labor_rate, default_margin FROM settings WHERE id = 1')->fetch();
    $laborRate = $settingsRow ? (float) $settingsRow['labor_rate'] : 120.0;
    $defaultMargin = $settingsRow ? (float) $settingsRow['default_margin'] : 30.0;

    $ingRows = $pdo->query('SELECT slug, name, price_per_unit, base_unit, cup_grams, tsp_grams FROM ingredients ORDER BY id ASC')->fetchAll();
    $ingredients = [];
    foreach ($ingRows as $row) {
        $ingredients[] = [
            'id' => $row['slug'],
            'name' => $row['name'],
            'pricePerUnit' => (float) $row['price_per_unit'],
            'baseUnit' => $row['base_unit'],
            'cupGrams' => (float) $row['cup_grams'],
            'tspGrams' => (float) $row['tsp_grams'],
        ];
    }

    $recipeRows = $pdo->query('SELECT id, slug, name, yield_label, art_key, hours FROM recipes ORDER BY id ASC')->fetchAll();
    $itemStmt = $pdo->prepare('SELECT ingredient_slug, amount, unit FROM recipe_items WHERE recipe_id = ? ORDER BY id ASC');
    $recipes = [];
    foreach ($recipeRows as $r) {
        $itemStmt->execute([(int) $r['id']]);
        $rItems = [];
        foreach ($itemStmt->fetchAll() as $it) {
            $rItems[] = [
                'ingredientId' => $it['ingredient_slug'],
                'amount' => (float) $it['amount'],
                'unit' => $it['unit'],
            ];
        }
        $recipes[] = [
            'id' => $r['slug'],
            'name' => $r['name'],
            'yieldLabel' => $r['yield_label'],
            'artKey' => $r['art_key'],
            'hours' => (float) $r['hours'],
            'items' => $rItems,
        ];
    }

    $orderRows = $pdo->query('SELECT id, order_code, date_label, order_name, customer_note, hours, labor_rate, margin_percent, ingredient_cost, labor_cost, base_cost, selling_price FROM orders ORDER BY id DESC')->fetchAll();
    $orderItemStmt = $pdo->prepare('SELECT ingredient_name, qty_label, unit_basis, cost FROM order_items WHERE order_id = ? ORDER BY id ASC');
    $history = [];
    foreach ($orderRows as $o) {
        $orderItemStmt->execute([(int) $o['id']]);
        $oItems = [];
        foreach ($orderItemStmt->fetchAll() as $oi) {
            $oItems[] = [
                'name' => $oi['ingredient_name'],
                'qtyLabel' => $oi['qty_label'],
                'unitBasis' => $oi['unit_basis'],
                'cost' => (float) $oi['cost'],
            ];
        }
        $history[] = [
            'id' => $o['order_code'],
            'dateLabel' => $o['date_label'],
            'orderName' => $o['order_name'],
            'customerNote' => $o['customer_note'],
            'hours' => (float) $o['hours'],
            'laborRate' => (float) $o['labor_rate'],
            'marginPercent' => (float) $o['margin_percent'],
            'ingredientCost' => (float) $o['ingredient_cost'],
            'laborCost' => (float) $o['labor_cost'],
            'baseCost' => (float) $o['base_cost'],
            'sellingPrice' => (float) $o['selling_price'],
            'items' => $oItems,
        ];
    }

    return [
        'mode' => 'mysql',
        'laborRate' => $laborRate,
        'defaultMargin' => $defaultMargin,
        'ingredients' => $ingredients,
        'recipes' => $recipes,
        'history' => $history,
    ];
}

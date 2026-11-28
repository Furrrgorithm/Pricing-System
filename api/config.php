<?php
declare(strict_types=1);

$localConfigPath = __DIR__ . '/config.local.php';
$localConfig = is_file($localConfigPath) ? require $localConfigPath : [];

if (!is_array($localConfig)) {
    $localConfig = [];
}

return [
    'host' => $localConfig['host'] ?? (getenv('DB_HOST') ?: '127.0.0.1'),
    'port' => (int) ($localConfig['port'] ?? (getenv('DB_PORT') ?: 3306)),
    'dbname' => $localConfig['dbname'] ?? (getenv('DB_NAME') ?: 'tinys_cake_pricing'),
    'user' => $localConfig['user'] ?? (getenv('DB_USER') ?: 'root'),
    'pass' => $localConfig['pass'] ?? (getenv('DB_PASS') !== false ? getenv('DB_PASS') : ''),
];

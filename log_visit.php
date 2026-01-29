<?php
// Admin-only visit logger. Appends to visits-log file in this directory.
// Stores: ISO date, IP, language, user agent, path

date_default_timezone_set('UTC');

$expectedToken = getenv('VISITS_LOG_TOKEN');
if (!$expectedToken || $expectedToken === 'CHANGE_ME') {
  http_response_code(403);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode(['ok' => false, 'error' => 'logging_disabled']);
  exit;
}

$providedToken = $_POST['token'] ?? ($_GET['token'] ?? '');
$raw = file_get_contents('php://input');
$payload = [];
if ($raw) {
  $decoded = json_decode($raw, true);
  if (is_array($decoded)) {
    $payload = $decoded;
  }
}
$jsonToken = isset($payload['token']) ? $payload['token'] : '';
if (!$providedToken && $jsonToken) {
  $providedToken = $jsonToken;
}
if (!$providedToken || !hash_equals($expectedToken, $providedToken)) {
  http_response_code(403);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode(['ok' => false, 'error' => 'forbidden']);
  exit;
}

$logFile = __DIR__ . DIRECTORY_SEPARATOR . 'visits-log';
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$lang = $payload['lang'] ?? ($_POST['lang'] ?? ($_GET['lang'] ?? 'unknown'));
$path = $payload['path'] ?? ($_POST['path'] ?? ($_GET['path'] ?? 'unknown'));
$ua = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';
$timestamp = gmdate('c');

$line = $timestamp
  . "\t" . $ip
  . "\t" . $lang
  . "\t" . $path
  . "\t" . $ua
  . PHP_EOL;

file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX);
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['ok' => true]);

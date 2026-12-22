<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['error' => 'Method not allowed']);
}

$data = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($data)) {
    respond(400, ['error' => 'Invalid request']);
}

// Silently accept bot submissions without sending them.
if (trim((string)($data['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if (
    $name === '' || strlen($name) > 120 ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false || strlen($email) > 254 ||
    strlen($phone) > 40 ||
    $message === '' || strlen($message) > 5000
) {
    respond(422, ['error' => 'Please check the form fields and try again']);
}

$body = "Website enquiry\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Phone: {$phone}\n\n"
    . "Message:\n{$message}\n";

$headers = [
    'From: Premium Care Website <info@premiumcarepng.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

if (!mail('info@premiumcarepng.com', 'Website enquiry', $body, implode("\r\n", $headers))) {
    respond(500, ['error' => 'Email could not be sent']);
}

respond(200, ['ok' => true]);

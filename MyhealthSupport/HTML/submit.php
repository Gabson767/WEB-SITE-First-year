<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $phone = htmlspecialchars($_POST['phone'] ?? "Not provided");
    $message = htmlspecialchars($_POST['message']);

    $timestamp = date("Y-m-d H:i:s");

    $file = 'enquiries.txt';
    $entry = "[$timestamp]\nName: $name\nEmail: $email\nPhone: $phone\nMessage: $message\n----------------------\n";

    file_put_contents($file, $entry, FILE_APPEND);

    echo "<h2>Thank You for Your Enquiry, $name!</h2>";
    echo "<p>We will contact you at $email soon.</p>";
}
?>

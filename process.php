<?php
// Galtiyan dekhne ke liye settings chalu ki
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// 1. Database Connection Details
$servername = "localhost";
$username = "root"; 
$password = "";     
$dbname = "my_portfolio";

// Connection banana
$conn = new mysqli($servername, $username, $password, $dbname);

// Connection check karna
if ($conn->connect_error) {
    die("Database Connection Failed: " . $conn->connect_error);
}

// 2. Form se data catch karna
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['username']);
    $email = htmlspecialchars($_POST['useremail']);
    $message = htmlspecialchars($_POST['usermessage']);

    // 3. Data ko Database Table mein insert karne ki Query
    $stmt = $conn->prepare("INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $message);

    echo "<div style='background-color: #0f172a; color: #f8fafc; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; font-family: sans-serif;'>";
    
    if ($stmt->execute()) {
        // Agar data database mein safalta-purvak save ho gaya
        echo "<h1 style='color: #38bdf8; margin-bottom: 20px;'>Data Saved in Database Successfully! 🗄️🎉</h1>";
    } else {
        // Agar query execution mein koi dikkat aayi
        echo "<h1 style='color: #ef4444; margin-bottom: 20px;'>Error saving data: " . $stmt->error . "</h1>";
    }
    
    echo "<div style='background: #1e293b; padding: 30px; border-radius: 15px; border: 1px solid #334155; text-align: left; max-width: 400px; width: 100%;'>";
    echo "<p style='font-size: 16px; margin-bottom: 10px;'><strong>Naam:</strong> " . $name . "</p>";
    echo "<p style='font-size: 16px; margin-bottom: 10px;'><strong>Email:</strong> " . $email . "</p>";
    echo "<p style='font-size: 16px; margin-bottom: 20px;'><strong>Status:</strong> Hamesha ke liye save ho gaya hai!</p>";
    echo "<a href='contact.html' style='display: block; text-align: center; color: #0f172a; background: #38bdf8; text-decoration: none; font-weight: bold; padding: 12px; border-radius: 25px;'>Wapas Jayein</a>";
    echo "</div>";
    echo "</div>";

    $stmt->close();
} else {
    echo "Access Denied!";
}

$conn->close();
?>

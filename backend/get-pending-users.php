<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

try {
    // Assurez-vous que 'config.php' définit correctement $host, $dbname, $username, $password
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Récupérer les utilisateurs en attente d'approbation
    // COLONNES CORRIGÉES : Remplacement de 'username' par 'firstname' et 'lastname'
    $stmt = $pdo->prepare("
        SELECT 
            id, 
            firstname,     
            lastname, 
            email, 
            phone_number,
            city,
            created_at 
        FROM 
            users 
        WHERE 
            status = 'pending' 
        ORDER BY 
            created_at DESC
    ");
    $stmt->execute();
    
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'users' => $users
    ]);
    
} catch (PDOException $e) {
    // Code d'erreur 42S22 est le 'Column not found'
    // Vous pouvez garder ce code d'erreur pour le débogage.
    echo json_encode([
        'success' => false,
        'error' => 'Erreur de base de données: ' . $e->getMessage()
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Erreur: ' . $e->getMessage()
    ]);
}
?>
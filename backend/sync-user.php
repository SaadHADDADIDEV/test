<?php
// Lignes de débogage pour éviter les balises HTML dans les erreurs
ini_set('display_errors', 0); // À REMETTRE À 0 APRÈS DÉBOGAGE
error_reporting(E_ALL);

// Configuration CORS
header("Access-Control-Allow-Origin: http://localhost:5175");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// NOTE IMPORTANTE: Ne laissez aucun espace ou caractère avant la balise <?php

$input = json_decode(file_get_contents("php://input"), true);

$uid = $input['uid'] ?? null;
$email = $input['email'] ?? null;

// Nouveaux champs d'inscription
$firstname = $input['firstname'] ?? null;
$lastname = $input['lastname'] ?? null;
$phone_number = $input['phone_number'] ?? null;
$city = $input['city'] ?? null;


if (!$uid || !$email) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "UID et Email requis (Requête mal formée)."]);
    exit;
}

try {
    // Connexion à la base de données (Vérifiez ces paramètres)
    $pdo = new PDO("mysql:host=localhost;dbname=sheikh_site;charset=utf8mb4", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 1. Vérifie si utilisateur déjà existant
    $stmt = $pdo->prepare("SELECT id, email, role, status, firstname, lastname FROM users WHERE firebase_uid = ?");
    $stmt->execute([$uid]);
    $existing = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($existing) {
        // 2. Utilisateur existant (Connexion)
        echo json_encode([
            "success" => true,
            "message" => "Utilisateur synchronisé (Connexion).",
            "user" => [
                "id" => $existing['id'],
                "name" => $existing['firstname'] . ' ' . $existing['lastname'], // Nom complet
                "email" => $existing['email'],
                "role" => $existing['role'],
                "status" => $existing['status']
            ]
        ]);
    } else {
        // 3. Créer nouvel utilisateur (Inscription)
        
        // Validation: Vérifier que tous les champs obligatoires pour l'inscription sont là
        // Si l'UID est nouveau et que ces champs manquent, c'est une requête d'inscription incomplète.
        if (!$firstname || !$lastname || !$phone_number || !$city) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Champs d'inscription (Prénom, Nom, Téléphone, Ville) requis pour la création."]);
            exit;
        }

        // Définir le rôle et statut
        $status = "pending";
        $role = "user";
        
        if ($email === "madarijalhikmainstitut@gmail.com") {
            $role = 'sheikh';
            $status = 'approved';
        }

        // REQUÊTE D'INSERTION MISE À JOUR AVEC LES NOUVELLES COLONNES
        $insert = $pdo->prepare("
            INSERT INTO users (firstname, lastname, email, phone_number, city, role, status, firebase_uid, password) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'FIREBASE_MANAGED') 
            ON DUPLICATE KEY UPDATE email=VALUES(email)
        ");
        
        $insert->execute([$firstname, $lastname, $email, $phone_number, $city, $role, $status, $uid]);

        $newUserId = $pdo->lastInsertId();

        echo json_encode([
            "success" => true,
            "message" => "Utilisateur créé avec succès (Inscription).",
            "user" => [
                "id" => $newUserId,
                "name" => $firstname . ' ' . $lastname, 
                "email" => $email,
                "role" => $role,
                "status" => $status
            ]
        ]);
    }
} catch (PDOException $e) {
    // Erreur de base de données (si le try/catch de connexion est passé)
    http_response_code(500); 
    echo json_encode(["success" => false, "error" => "Erreur de base de données: " . $e->getMessage()]);
}
?>
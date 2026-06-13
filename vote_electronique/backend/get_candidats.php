<?php
header('Content-Type: application/json');
require_once 'config.php';

try {
    $stmt = $pdo->query("SELECT id, nom, photo, programme FROM candidates ORDER BY id");
    $candidats = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'candidats' => $candidats
    ]);
} catch(Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erreur lors de la récupération des candidats'
    ]);
}
?>
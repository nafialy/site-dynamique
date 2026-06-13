<?php
header('Content-Type: application/json');
require_once 'config.php';

try {
    $query = "
        SELECT 
            c.id,
            c.nom,
            c.photo,
            COUNT(v.id) as nombre_votes
        FROM candidates c
        LEFT JOIN votes v ON c.id = v.id_candidat
        GROUP BY c.id, c.nom, c.photo
        ORDER BY nombre_votes DESC
    ";
    
    $stmt = $pdo->query($query);
    $resultats = $stmt->fetchAll();
    
   
    $totalVotes = array_sum(array_column($resultats, 'nombre_votes'));
    
    
    foreach ($resultats as &$candidat) {
        $candidat['pourcentage'] = $totalVotes > 0 
            ? round(($candidat['nombre_votes'] / $totalVotes) * 100, 1) 
            : 0;
    }
    
    echo json_encode([
        'success' => true,
        'resultats' => $resultats,
        'total_votes' => $totalVotes
    ]);
    
} catch(Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erreur lors de la récupération des résultats'
    ]);
}
?>
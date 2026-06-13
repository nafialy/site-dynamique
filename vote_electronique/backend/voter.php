<?php
header('Content-Type: application/json');
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['id_etudiant']) || !isset($data['id_candidat'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Données invalides'
    ]);
    exit;
}

$id_etudiant = trim($data['id_etudiant']);
$id_candidat = (int)$data['id_candidat'];


if (empty($id_etudiant)) {
    echo json_encode([
        'success' => false,
        'message' => 'L\'identifiant étudiant est requis'
    ]);
    exit;
}

try {
   
    $checkStmt = $pdo->prepare("SELECT id FROM votes WHERE id_etudiant = ?");
    $checkStmt->execute([$id_etudiant]);
    
    if ($checkStmt->rowCount() > 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Vous avez déjà voté ! Un seul vote par étudiant est autorisé.'
        ]);
        exit;
    }
    
   
    $checkCandidat = $pdo->prepare("SELECT id FROM candidates WHERE id = ?");
    $checkCandidat->execute([$id_candidat]);
    
    if ($checkCandidat->rowCount() === 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Candidat invalide'
        ]);
        exit;
    }
    
   
    $insertStmt = $pdo->prepare("INSERT INTO votes (id_etudiant, id_candidat, date_vote) VALUES (?, ?, NOW())");
    $insertStmt->execute([$id_etudiant, $id_candidat]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Votre vote a été enregistré avec succès !'
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erreur lors de l\'enregistrement du vote'
    ]);
}
?>
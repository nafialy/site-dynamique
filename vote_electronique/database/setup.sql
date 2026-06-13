
CREATE DATABASE IF NOT EXISTS vote_electronique_db;
USE vote_electronique_db;


CREATE TABLE IF NOT EXISTS candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    photo VARCHAR(255) NOT NULL,
    programme TEXT NOT NULL
);


CREATE TABLE IF NOT EXISTS votes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_etudiant VARCHAR(20) NOT NULL UNIQUE,
    id_candidat INT NOT NULL,
    date_vote DATETIME NOT NULL,
    FOREIGN KEY (id_candidat) REFERENCES candidates(id)
);


INSERT INTO candidates (nom, photo, programme) VALUES
('Mouss diop', 'https://randomuser.me/api/portraits/men/1.jpg', 'Modernisation de l''enseignement, création d''une bibliothèque numérique, soutien aux étudiants en difficulté.'),
('Fatima ndiaye', 'https://randomuser.me/api/portraits/women/2.jpg', 'Renforcement des activités sportives et culturelles, amélioration de la restauration scolaire.'),
('Mouhamed wade', 'https://randomuser.me/api/portraits/men/3.jpg', 'Organisation de workshops professionnels, partenariats avec les entreprises, stage garanti.');
('Nafi thiam', 'https://randomuser.me/api/portraits/men/3.jpg', 'Organisation de workshops professionnels, partenariats avec les entreprises, stage garanti.');
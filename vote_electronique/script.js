
const API_BASE = 'backend/';


document.addEventListener('DOMContentLoaded', () => {
    chargerCandidats();
    chargerResultats();
    initialiserFormulaire();
});


async function chargerCandidats() {
    try {
        const response = await fetch(`${API_BASE}get_candidats.php`);
        const data = await response.json();

        const container = document.getElementById('candidates-container');
        const selectCandidat = document.getElementById('candidat-select');

        if (data.success && data.candidats.length > 0) {

            container.innerHTML = data.candidats.map(candidat => `
                <div class="candidate-card" data-id="${candidat.id}">
                    <img src="${candidat.photo}" alt="${candidat.nom}" class="card-img" onerror="this.src='https://via.placeholder.com/300x250?text=Photo+Non+Disponible'">
                    <div class="card-content">
                        <h3>${escapeHtml(candidat.nom)}</h3>
                        <p class="programme">📌 ${escapeHtml(candidat.programme)}</p>
                        <button class="btn-card-vote" onclick="selectionnerCandidat(${candidat.id}, '${escapeHtml(candidat.nom)}')">
                            🗳️ Voter pour ${escapeHtml(candidat.nom)}
                        </button>
                    </div>
                </div>
            `).join('');


            selectCandidat.innerHTML = '<option value="">-- Sélectionnez un candidat --</option>' +
                data.candidats.map(candidat =>
                    `<option value="${candidat.id}">${escapeHtml(candidat.nom)}</option>`
                ).join('');
        } else {
            container.innerHTML = '<div class="loading">Aucun candidat trouvé</div>';
        }
    } catch (error) {
        console.error('Erreur:', error);
        document.getElementById('candidates-container').innerHTML =
            '<div class="loading">Erreur lors du chargement des candidats</div>';
    }
}


async function chargerResultats() {
    try {
        const response = await fetch(`${API_BASE}get_resultats.php`);
        const data = await response.json();

        const container = document.getElementById('results-container');

        if (data.success && data.resultats.length > 0) {
            container.innerHTML = `
                <div class="results-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Candidat</th>
                                <th>Voix</th>
                                <th>Pourcentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.resultats.map(resultat => `
                                <tr>
                                    <td><strong>${escapeHtml(resultat.nom)}</strong></td>
                                    <td>${resultat.nombre_votes}</td>
                                    <td>
                                        <div class="progress-bar">
                                            <div class="progress-fill" style="width: ${resultat.pourcentage}%">
                                                ${resultat.pourcentage}%
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                        <tfoot>
                            <tr style="background: #f0f0f0;">
                                <td><strong>Total des votes</strong></td>
                                <td colspan="2"><strong>${data.total_votes}</strong></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            `;
        } else {
            container.innerHTML = '<div class="loading">Aucun résultat pour le moment</div>';
        }
    } catch (error) {
        console.error('Erreur:', error);
        document.getElementById('results-container').innerHTML =
            '<div class="loading">Erreur lors du chargement des résultats</div>';
    }
}


function initialiserFormulaire() {
    const form = document.getElementById('vote-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const idEtudiant = document.getElementById('id_etudiant').value;
        const idCandidat = document.getElementById('candidat-select').value;

        if (!idEtudiant || !idCandidat) {
            afficherMessage('Veuillez saisir votre identifiant et choisir un candidat', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_BASE}voter.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id_etudiant: idEtudiant,
                    id_candidat: parseInt(idCandidat)
                })
            });

            const data = await response.json();

            if (data.success) {
                afficherMessage(data.message, 'success');
                document.getElementById('vote-form').reset();
                chargerResultats(); // Rafraîchir les résultats
            } else {
                afficherMessage(data.message, 'error');
            }
        } catch (error) {
            console.error('Erreur:', error);
            afficherMessage('Erreur lors de l\'enregistrement du vote', 'error');
        }
    });
}


function selectionnerCandidat(id, nom) {
    const select = document.getElementById('candidat-select');
    select.value = id;


    document.querySelectorAll('.candidate-card').forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.id == id) {
            card.classList.add('selected');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    afficherMessage(`Candidat ${nom} sélectionné`, 'success');
    setTimeout(() => {
        document.getElementById('message').innerHTML = '';
    }, 2000);
}


function afficherMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = `<div class="${type}">${message}</div>`;
    setTimeout(() => {
        if (messageDiv.innerHTML === `<div class="${type}">${message}</div>`) {
            messageDiv.innerHTML = '';
        }
    }, 5000);
}


function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
// ====================================================================
// CONFIGURATION GLOBALE
// ====================================================================

// VOTRE NUMÉRO WHATSAPP (Code pays 229 + 8 chiffres)
const numeroWhatsApp = "22948411640"; 

let panier = [];

// ====================================================================
// FONCTIONS DE GESTION DU PANIER (Catalogue)
// ====================================================================

function mettreAJourPanier() {
    const detailsDiv = document.getElementById('panier-details');
    const totalSpan = document.getElementById('total-prix');
    const commanderBtn = document.getElementById('commander-whatsapp');
    let totalPrix = 0;

    detailsDiv.innerHTML = '';

    if (panier.length === 0) {
        detailsDiv.innerHTML = 'Votre panier est vide.';
        commanderBtn.disabled = true;
    } else {
        panier.forEach((item, index) => {
            const prixFormatte = item.prix.toLocaleString('fr-FR');
            
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('panier-item');
            
            itemDiv.innerHTML = `
                <span>${item.nom} (${prixFormatte} FCFA)</span>
                <span class="remove-btn" onclick="retirerDuPanier(${index})">X</span>
            `;
            detailsDiv.appendChild(itemDiv);
            totalPrix += item.prix;
        });
        
        commanderBtn.disabled = false;
    }
    
    totalSpan.textContent = totalPrix.toLocaleString('fr-FR') + ' FCFA';
}

function ajouterAuPanier(bouton) {
    const carte = bouton.closest('.mini');
    const nom = carte.dataset.nomLivre;
    const prix = parseInt(carte.dataset.prix); 

    if (nom && !isNaN(prix)) {
        panier.push({ nom, prix });
        mettreAJourPanier();
        alert(`${nom} a été ajouté au panier !`); 
    } else {
        alert("Erreur: Données de livre manquantes ou incorrectes.");
    }
}

function retirerDuPanier(index) {
    panier.splice(index, 1); 
    mettreAJourPanier();
}

function finaliserCommande() {
    if (panier.length === 0) {
        alert("Votre panier est vide. Veuillez ajouter des livres avant de commander.");
        return;
    }

    let totalPrix = 0;
    let listeLivres = '';

    panier.forEach((item) => {
        totalPrix += item.prix;
        const prixFormatte = item.prix.toLocaleString('fr-FR');
        listeLivres += `\n- ${item.nom} (${prixFormatte} FCFA)`;
    });

    const totalFormatte = totalPrix.toLocaleString('fr-FR');

    const message = `Bonjour Lady MC Motivation,

Je souhaiterais commander les e-books suivants :
${listeLivres}

*Montant Total : ${totalFormatte} FCFA*

Merci de m'indiquer la procédure de paiement et les détails d'envoi.
Cordialement,
`;

    const messageEncode = encodeURIComponent(message);
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${messageEncode}`;

    window.open(urlWhatsApp, '_blank');
    
    panier = [];
    mettreAJourPanier();
}

// ====================================================================
// FONCTIONS DES FORMULAIRES (Coaching Privé)
// ====================================================================

function envoyerCoaching() { 
    // Pas besoin de event.preventDefault() ou return false car le bouton est type="button"
    
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const numero = document.getElementById('num').value;
    const email = document.getElementById('mail').value;

    if (!nom || !prenom || !numero || !email) {
        alert("Veuillez remplir tous les champs du formulaire.");
        return;
    }

    const message = `Bonjour Lady MC Motivation,

Je souhaite m'inscrire pour un coaching privé. Voici mes informations :
- Nom : ${nom}
- Prénom : ${prenom}
- Téléphone : ${numero}
- Email : ${email}

Veuillez me recontacter pour discuter des prochaines étapes.
Merci.`;

    const messageEncode = encodeURIComponent(message);
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${messageEncode}`;
    window.open(urlWhatsApp, '_blank');
    
    document.getElementById('form-coaching').reset();
}

function envoyerRechercheLivre() {
    // Pas besoin de event.preventDefault() ou return false car le bouton est type="button"

    const livre = document.getElementById('livre').value;

    if (!livre) {
        alert("Veuillez indiquer le titre du livre que vous recherchez.");
        return;
    }

    const message = `Bonjour Lady MC Motivation,

Je recherche un e-book que je n'ai pas trouvé dans le catalogue :
- Titre demandé : ${livre}

Pourriez-vous m'indiquer s'il est disponible ou s'il sera bientôt ajouté ?
Merci.`;

    const messageEncode = encodeURIComponent(message);
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${messageEncode}`;
    window.open(urlWhatsApp, '_blank');
    
    document.getElementById('form-recherche').reset();
}


// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', mettreAJourPanier);
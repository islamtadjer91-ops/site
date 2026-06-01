let panier = JSON.parse(localStorage.getItem("panier")) || [];

function save(){
    localStorage.setItem("panier", JSON.stringify(panier));
}

function grouperPanier() {
    const map = new Map();
    panier.forEach(item => {
        const key = item.id;
        if (!map.has(key)) {
            map.set(key, { ...item, quantite: 1 });
        } else {
            map.get(key).quantite += 1;
        }
    });
    return Array.from(map.values());
}

function afficherPanier(){
    const box = document.getElementById("panier-container");
    const actionsBox = document.getElementById("actions-container");
    if(!box || !actionsBox) return;

    const items = grouperPanier();
    let total = 0;

    if (items.length === 0) {
        box.innerHTML = `
            <section class="empty-state">
                <h2>Votre panier est vide</h2>
                <p>Ajoutez une voiture depuis la page de produits pour commencer votre réservation.</p>
                <a class="btn btn-secondary" href="produits.html">Voir les voitures</a>
            </section>
        `;
        actionsBox.innerHTML = "";
        return;
    }

    box.innerHTML = "";

    items.forEach(item => {
        const sousTotal = item.prix * item.quantite;
        total += sousTotal;

        box.innerHTML += `
        <div class="cart-card">
            <img src="${item.image}" alt="${item.marque} ${item.modele}">
            <div class="cart-card-details">
                <h3>${item.marque} ${item.modele}</h3>
                <p>${item.prix.toLocaleString('fr-FR')} € par unité</p>
                <div class="quantity-controls">
                    <button onclick="changerQuantite(${item.id}, -1)">-</button>
                    <span>${item.quantite}</span>
                    <button onclick="changerQuantite(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-card-info">
                <strong>Sous-total</strong>
                <p>${sousTotal.toLocaleString('fr-FR')} €</p>
                <button class="btn btn-secondary" onclick="supprimerItem(${item.id})">Supprimer</button>
            </div>
        </div>`;
    });

    actionsBox.innerHTML = `
    <div>
        <h2>Total panier</h2>
        <p>${total.toLocaleString('fr-FR')} €</p>
    </div>
    <div class="summary-actions">
        <button onclick="acheter()" class="btn btn-primary">Payer</button>
        <button onclick="viderPanier()" class="btn btn-secondary">Vider le panier</button>
    </div>`;
}

function changerQuantite(id, delta) {
    const index = panier.findIndex(item => item.id === id);
    if (index === -1) return;

    if (delta === 1) {
        panier.push(panier[index]);
    } else {
        const keep = [];
        let removed = false;

        for (let item of panier) {
            if (item.id === id && !removed) {
                removed = true;
                continue;
            }
            keep.push(item);
        }

        panier = keep;
    }

    save();
    afficherPanier();
}

function supprimerItem(id) {
    panier = panier.filter(item => item.id !== id);
    save();
    afficherPanier();
}

function viderPanier(){
    panier = [];
    save();
    afficherPanier();
}

function acheter(){
    document.getElementById("payment-modal").style.display="flex";
}

function fermerModal(){
    document.getElementById("payment-modal").style.display="none";
}

function confirmerPaiement(){
    if(panier.length===0) return;

    panier = [];
    save();
    fermerModal();
    afficherPanier();

    alert("Achat effectué ! Merci de votre réservation.");
}

document.addEventListener("DOMContentLoaded", afficherPanier);
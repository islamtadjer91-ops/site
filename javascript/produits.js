const voitures = [
    /* 🔵 AUDI */
    {
        id: 1,
        marque: "Audi",
        modele: "RS6 Avant",
        prix: 140000,
        image: "https://content.presspage.com/uploads/1442/1920_rs6-000002hoofdfoto-654949.jpg?10000",
        moteur: "4.0L V8 Biturbo",
        chevaux: 630,
        couple: "850 Nm",
        zero100: "3.4 sec",
        vitesse: "305 km/h"
},


    {
        id: 2,
        marque: "Audi",
        modele: "A3 Sportback",
        prix: 35000,
        image: "https://aupvuiezrp.cloudimg.io/v7/https://s3.eu-central-1.amazonaws.com/datamotive-sulu-assets/pouw-content/01/dsc01718.jpg?width=840&height=630",
        moteur: "2.0L TFSI",
        chevaux: 150,
        couple: "250 Nm",
        zero100: "8.4 sec",
        vitesse: "224 km/h",
},
    {
        id: 3,
        marque: "Audi",
        modele: "A4",
        prix: 45000,
        image: "https://cms-assets.autoscout24.com/uaddx06iwzdz/of50RgUFUJU9XuoP5qhJm/a1a83caf7250edd7f91b245046538031/audi-a4-2019-29-2.jpg?w=1100",
        moteur: "2.0L TFSI",
        chevaux: 190,
        couple: "320 Nm",
        zero100: "7.3 sec",
        vitesse: "240 km/h",
},
    {
        id: 4,
        marque: "Audi",
        modele: "Q5",
        prix: 60000,
        image: "https://emea-dam.audi.com/adobe/assets/urn:aaid:aem:982642eb-c19a-4133-91b2-ee4e7effda58/as/Q5_2024_6823_V1-S.jpg?width=576",
        moteur: "2.0L TFSI",
        chevaux: 204,
        couple: "340 Nm",
        zero100: "7.6 sec",
        vitesse: "222 km/h",
},
    {
        id: 5,
        marque: "Audi",
        modele: "R8",
        prix: 180000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800",
        moteur: "5.2L V10",
        chevaux: 570,
        couple: "550 Nm",
        zero100: "3.5 sec",
        vitesse: "330 km/h",
 },

    /* ⚫ BMW */
    {
        id: 6,
        marque: "BMW",
        modele: "M3 Competition",
        prix: 100000,
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800",
        moteur: "3.0L 6 cylindres Twin Turbo",
        chevaux: 510,
        couple: "650 Nm",
        zero100: "3.9 sec",
        vitesse: "290 km/h",
    },
    {
        id: 7,
        marque: "BMW",
        modele: "X5",
        prix: 80000,
        image: "https://smartcdn.gprod.postmedia.digital/driving/wp-content/uploads/2024/09/bmw-x5-edition-25-ja-5.jpg",
        moteur: "3.0L 6 cylindres",
        chevaux: 286,
        couple: "650 Nm",
        zero100: "6.1 sec",
        vitesse: "235 km/h"
    },
    {
        id: 8,
        marque: "BMW",
        modele: "Série 3",
        prix: 50000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800",
        moteur: "2.0L Diesel",
        chevaux: 190,
        couple: "400 Nm",
        zero100: "7.1 sec",
        vitesse: "235 km/h"
    },
    {
        id: 9,
        marque: "BMW",
        modele: "Série 5",
        prix: 65000,
        image: "https://images.netdirector.co.uk/gforces-auto/image/upload/w_392,h_294,dpr_2.0,q_auto,c_fill,f_auto,fl_lossy/auto-client/f78cb706d9638a083c8324f1fc5674c6/2023_07_12_bmw_mena_5_series_performance.jpg"
    },
    {
        id: 10,
        marque: "BMW",
        modele: "i8",
        prix: 150000,
        image: "https://images.thewest.com.au/publication/B88993698Z/1539744580702_G211SJPT1.2-1.jpg",
        moteur: "2.0L Turbo",
        chevaux: 252,
        couple: "350 Nm",
        zero100: "6.0 sec",
        vitesse: "250 km/h"
    },

    /* 🟡 VOLKSWAGEN */
    {
        id: 11,
        marque: "Volkswagen",
        modele: "Golf 8",
        prix: 30000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH6T3RlM6xMWVqHVUIA__WbZk66g6w4d9fpQ&s",
        moteur: "1.5L TSI",
        chevaux: 150,
        couple: "250 Nm",
        zero100: "8.5 sec",
        vitesse: "224 km/h"
    },
    {
        id: 12,
        marque: "Volkswagen",
        modele: "Passat",
        prix: 40000,
        image: "https://uploads.vw-mms.de/system/production/images/vwn/029/415/images/869424d4159b91be4431c309c1e63f53ea727f0f/DB2019AU00902_web_1600.jpg?1649155074",
        moteur: "2.0L TDI",
        chevaux: 150,
        couple: "340 Nm",
        zero100: "8.2 sec",
        vitesse: "220 km/h"
    },
    {
        id: 13,
        marque: "Volkswagen",
        modele: "Tiguan",
        prix: 42000,
        image: "https://cms-assets.autoscout24.com/uaddx06iwzdz/6yKTRNqqp1WsmunBH4nnal/46330e3d67cdba09a9c5c7c14f7b0402/volkswagen-tiguan-front.jpeg?w=1100",
        moteur: "2.0L TSI",
        chevaux: 190,
        couple: "320 Nm",
        zero100: "7.4 sec",
        vitesse: "210 km/h"
    },
    {
        id: 14,
        marque: "Volkswagen",
        modele: "Touareg",
        prix: 70000,
        image: "https://uploads.vw-mms.de/system/production/images/vwn/038/976/images/4e9b0c09e53070c4e90708f0153ff34298b21394/DB2022AU00475_web_1600.jpg?1653306096",
        moteur: "3.0L V6",
        chevaux: 286,
        couple: "600 Nm",
        zero100: "6.1 sec",
        vitesse: "235 km/h"
    },
    {
        id: 15,
        marque: "Volkswagen",
        modele: "Polo",
        prix: 20000,
        image: "https://www.cacars.co.uk/Posts/files/vw-polo-review-1_638327865225965726.jpg",
        moteur: "1.0L TSI",
        chevaux: 95,
        couple: "175 Nm",
        zero100: "10.8 sec",
        vitesse: "187 km/h"
    },

    /* 🟢 SKODA */
    {
        id: 16,
        marque: "Skoda",
        modele: "Octavia",
        prix: 28000,
        image: "https://images.caradisiac.com/logos/1/1/8/1/261181/S0-nouvelle-skoda-octavia-prix-a-partir-de-26-430-eur-184158.jpg",
        moteur: "2.0L TDI",
        chevaux: 150,
        couple: "360 Nm",
        zero100: "8.1 sec",
        vitesse: "230 km/h"
    },
    {
        id: 17,
        marque: "Skoda",
        modele: "Superb",
        prix: 42000,
        image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e4c9d505-d055-45f2-aa11-7d8a2f9c57ed/d8p0sg3-1fedb6da-fcde-4792-a8d6-f85feb8aa63f.jpg/v1/fill/w_1600,h_1063,q_75,strp/2016_skoda_superb_in_magnetic_brown_by_splicer436_d8p0sg3-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA2MyIsInBhdGgiOiIvZi9lNGM5ZDUwNS1kMDU1LTQ1ZjItYWExMS03ZDhhMmY5YzU3ZWQvZDhwMHNnMy0xZmVkYjZkYS1mY2RlLTQ3OTItYThkNi1mODVmZWI4YWE2M2YuanBnIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.rHeW57w9CN4Unip_wx0iG8fIBitwtui-7TNfFstNcHY",
        moteur: "2.0L TSI",
        chevaux: 280,
        couple: "350 Nm",
        zero100: "5.8 sec",
        vitesse: "250 km/h"
    },
    {
        id: 18,
        marque: "Skoda",
        modele: "Kodiaq",
        prix: 45000,
        image: "https://www.largus.fr/images/styles/max_1300x1300/public/images/skoda-kodiaq-scout.jpg?itok=GoN8lziI",
        moteur: "2.0L TDI",
        chevaux: 190,
        couple: "400 Nm",
        zero100: "8.0 sec",
        vitesse: "210 km/h"
    },
    {
        id: 19,
        marque: "Skoda",
        modele: "Fabia",
        prix: 20000,
        image: "https://cdn.skoda-auto.com/images/sites/enmaster-v2/5124113b-085e-48a6-a682-72770bfdad77/3b7484b16f6ce90a40121ee87e4db4c4/ModelCharacterGalleryModule/7632a1f0aa516594d6a0e94356eefae7250acf63669750b30971a08237c5496b/Default_bp1920_1.webp",
        moteur: "1.0L MPI",
        chevaux: 80,
        couple: "95 Nm",
        zero100: "14 sec",
        vitesse: "170 km/h"
    },
    {
        id: 20,
        marque: "Skoda",
        modele: "Kamiq",
        prix: 25000,
        image: "https://images.autoweek.nl/256968377/width/1024/256968377",
        moteur: "1.0L TSI",
        chevaux: 115,
        couple: "200 Nm",
        zero100: "10.0 sec",
        vitesse: "195 km/h"
    },

    /* ✨ NOUVELLE VOITURE */
    {
        id: 21,
        marque: "BMW",
        modele: "I3X SUV",
        prix: 65000,
        image: "data:image/jpeg;base64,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",
        moteur: "Electric",
        chevaux: 469,
        couple: "645 Nm",
        zero100: "4.9 sec",
        vitesse: "200 km/h"
    }
];

/* 🛒 PANIER (GLOBAL LOCALSTORAGE) */
let panier = JSON.parse(localStorage.getItem("panier")) || [];

/* 🔥 AJOUTER AU PANIER */
function ajouterPanier(id) {
    const produit = voitures.find(v => v.id === id);
    if (!produit) return;

    panier.push(produit);
    localStorage.setItem("panier", JSON.stringify(panier));
    updateCartCount();
    alert(`${produit.marque} ${produit.modele} ajouté au panier !`);
}

function updateCartCount() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    badge.textContent = panier.length;
}

/* 🛒 AFFICHER PANIER */
function afficherPanier() {
    const zone = document.getElementById("panier");
    if (!zone) return;

    zone.innerHTML = "";
    let total = 0;

    panier.forEach((p, index) => {
        total += p.prix;

        zone.innerHTML += `
        <p>
            ${p.marque} ${p.modele} - ${p.prix}€
            <button onclick="supprimer(${index})">❌</button>
        </p>
        `;
    });

    zone.innerHTML += `<h3>Total : ${total}€</h3>`;
}

/* ❌ SUPPRIMER */
function supprimer(index) {
    panier.splice(index, 1);
    localStorage.setItem("panier", JSON.stringify(panier));
    updateCartCount();
    afficherPanier();
}

/* 🚗 AFFICHER VOITURES */
function afficherVoitures(liste = voitures) {
    const container = document.getElementById("produits-container");
    if (!container) return;

    container.innerHTML = "";

    liste.forEach(v => {
     container.innerHTML += 
     `
<div class="product-card" onclick="voirDetails(${v.id})" draggable="true" ondragstart="drag(event, ${v.id})">
    <div class="product-image">
        <img src="${v.image}" alt="${v.marque} ${v.modele}">
    </div>
    <div class="product-info">
        <div class="product-brand">${v.marque}</div>
        <div class="product-name">${v.modele}</div>
        <div class="product-specs">
            <p><strong>${v.chevaux}</strong> ch | <strong>${v.zero100}</strong> | <strong>${v.vitesse}</strong></p>
        </div>
        <div class="product-price">${v.prix.toLocaleString('fr-FR')} €</div>
        <div class="product-actions">
            <button class="btn-view" onclick="event.stopPropagation(); voirDetails(${v.id})">Consulter</button>
            <button class="btn-view" onclick="event.stopPropagation(); ajouterPanier(${v.id})">Panier</button>
        </div>
    </div>
</div>
`;

    });
}

/* 🔍 FILTRE */
function filtrer(marque) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(marque) || (marque === "Tous" && btn.textContent.includes("Tous"))) {
            btn.classList.add('active');
        }
    });
    
    if (marque === "Tous") {
        afficherVoitures(voitures);
    } else {
        afficherVoitures(voitures.filter(v => v.marque === marque));
    }
}

/* 🔍 RECHERCHE */
function rechercher() {
    const value = document.getElementById("search")?.value.toLowerCase();

    const result = voitures.filter(v =>
        v.marque.toLowerCase().includes(value) ||
        v.modele.toLowerCase().includes(value)
    );

    afficherVoitures(result);
}

function voirDetails(id) {
    window.location.href = `voiture-detail.html?id=${id}`;
}

/* 🚀 INIT */
document.addEventListener("DOMContentLoaded", () => {
    afficherVoitures(voitures);
    updateCartCount();
});

/* 🧲 DRAG & DROP */
function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev, id) {
    ev.dataTransfer.setData("id", id);
}

function drop(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData("id");
    ajouterPanier(Number(id));
}
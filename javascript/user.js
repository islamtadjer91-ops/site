function showMessage(text, type = "info") {
    const messageElement = document.getElementById("auth-message");
    if (!messageElement) return;
    messageElement.textContent = text;
    messageElement.className = `auth-message ${type}`;
}

function clearMessage() {
    const messageElement = document.getElementById("auth-message");
    if (!messageElement) return;
    messageElement.textContent = "";
    messageElement.className = "auth-message";
}

function togglePassword(fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
}

function validerInscription(e) {
    e.preventDefault();
    clearMessage();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (!nom) {
        showMessage("Veuillez saisir votre nom.", "error");
        return;
    }

    if (!emailRegex.test(email)) {
        showMessage("Email invalide.", "error");
        return;
    }

    if (!passRegex.test(pass)) {
        showMessage("Mot de passe invalide. Utilisez 6 caractères minimum et 1 chiffre.", "error");
        return;
    }

    if (pass !== confirm) {
        showMessage("Les mots de passe ne correspondent pas.", "error");
        return;
    }

    const user = { nom, email, pass };
    localStorage.setItem("user", JSON.stringify(user));

    showMessage("Inscription réussie ! Redirection en cours...", "success");
    setTimeout(() => {
        window.location.href = "connexion.html";
    }, 1200);
}

function connexion(e) {
    e.preventDefault();
    clearMessage();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        showMessage("Aucun compte trouvé. Inscrivez-vous d'abord.", "error");
        return;
    }

    if (user.email === email && user.pass === pass) {
        showMessage("Connexion réussie ! Vous êtes redirigé.", "success");
        setTimeout(() => {
            window.location.href = "../index.html";
        }, 900);
    } else {
        showMessage("Email ou mot de passe incorrect.", "error");
    }
}
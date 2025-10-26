const container = document.getElementById('container');
const registerBtn = document.getElementById('register'); // Utilisez une majuscule pour "B" (registerBtn)
const loginBtn = document.getElementById('login'); // Correct

// Ajouter les écouteurs d'événements
registerBtn.addEventListener('click', () => {
    container.classList.add('active'); // Corrigé
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active'); // Correct
});

document.addEventListener('DOMContentLoaded', () => {
  // Selection des elements du DOM
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');

  // Fonction pour generer un code couleur hexadecimal aleatoire
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // ecouteur evenement au clic sur le boutons
  changeColorBtn.addEventListener('click', () => {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});
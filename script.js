// ==========================================
// 1. GESTIONE MENU MOBILE (Globale e sicura)
// ==========================================
window.menuAnimation = function(x) {
    const menuNasc = document.querySelector(".menu2");
    x.classList.toggle("change");
    if (menuNasc) {
        menuNasc.classList.toggle("change");
    }
};

// ==========================================
// 2. FUNZIONE DI GENERAZIONE DINAMICA
// ==========================================
function generaStrutturaAnime() {
    if (typeof animeDatabase === 'undefined') {
        console.error("Errore: 'animeDatabase' non trovato. Verifica di aver incluso dati.js prima di script.js.");
        return;
    }

    animeDatabase.forEach(anime => {
        const container = document.querySelector(`.anime-grid[data-section="${anime.section}"]`);
        
        if (container) {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            gridItem.innerHTML = `
                <img src="${anime.img}" alt="${anime.title}">
                <p class="title">${anime.title}</p>
                <p class="description"></p>
            `;

            container.appendChild(gridItem);
        }
    });
}

// ==========================================
// 3. INIZIALIZZAZIONE LOGICA SITO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // Genera gli anime nella griglia
    generaStrutturaAnime();

    // Gestione della Barra di Ricerca
    const searchInput = document.querySelector('.searchBar input[type="text"]');
    const searchButton = document.querySelector('.searchBar button');
    
    const filterItems = () => {
        const gridItems = document.querySelectorAll('.anime-grid .grid-item');
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        gridItems.forEach(item => {
            const titleElement = item.querySelector('.title');
            if (titleElement) {
                const titleText = titleElement.textContent.toLowerCase();
                item.style.display = titleText.includes(searchTerm) ? 'flex' : 'none';
            }
        });
    };

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', filterItems);
        searchInput.addEventListener('input', filterItems); 
    }
});
// ==========================================
// 4. GESTIONE VIDEO OPENING / ENDING (IFRAME)
// ==========================================
let allIframe = document.querySelectorAll("iframe");
document.querySelectorAll(".opEd").forEach((e) => {
    let iframe = e.querySelector("iframe");
    e.querySelectorAll("h3").forEach((e2) => {
        e2.addEventListener("click", function(event) {   
            let videoSrc = event.currentTarget.getAttribute("data-src");
            allIframe.forEach((e3) => {
                e3.setAttribute("src", "");
            });
            if (iframe) {
                iframe.setAttribute("src", videoSrc);
            }
        });
    });
});
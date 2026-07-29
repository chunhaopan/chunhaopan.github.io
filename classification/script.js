document.addEventListener("DOMContentLoaded", () => {
    // Verifica che il file dati.js sia stato caricato
    if (typeof animeDatabase === 'undefined') {
        console.error("Errore: 'animeDatabase' non trovato. Assicurati che ../dati.js sia caricato prima di questo script.");
        return;
    }

    // Cicla attraverso l'unico database di anime
    animeDatabase.forEach(anime => {
        // Se l'anime ha una proprietà 'tier' definita...
        if (anime.tier) {
            // ...trova il contenitore corrispondente (S, A, B, C, D, E)
            const contentDiv = document.querySelector(`.row[data-tier="${anime.tier}"] .tier-content`);
            
            if (contentDiv) {
                // Crea l'immagine dinamicamente
                const imgElement = document.createElement("img");
                imgElement.src = anime.img;
                imgElement.alt = anime.title;
                imgElement.title = anime.title; // Mostra il titolo quando ci passi sopra con il mouse!
                imgElement.loading = "lazy";
                
                contentDiv.appendChild(imgElement);
            }
        }
    });
});
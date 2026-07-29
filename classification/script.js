document.addEventListener("DOMContentLoaded", () => {
    // Controllo che il database sia presente
    if (typeof animeDatabase === 'undefined') {
        console.error("Errore: 'animeDatabase' non trovato. Assicurati di aver incluso ../dati.js nell'HTML.");
        return;
    }

    animeDatabase.forEach(anime => {
        // Genera solo se il tier esiste e non è una stringa vuota
        if (anime.tier && anime.tier.trim() !== "") {
            const tierKey = anime.tier.trim().toUpperCase();
            const contentDiv = document.querySelector(`.row[data-tier="${tierKey}"] .tier-content`);
            
            if (contentDiv) {
                const imgElement = document.createElement("img");
                
                // Corregge il percorso delle immagini locali per le sottocartelle
                let imgSrc = anime.img;
                if (!imgSrc.startsWith("http") && !imgSrc.startsWith("/")) {
                    imgSrc = "/" + imgSrc; 
                }

                imgElement.src = imgSrc;
                imgElement.alt = anime.title;
                imgElement.title = anime.title;
                imgElement.loading = "lazy";
                
                contentDiv.appendChild(imgElement);
            }
        }
    });
});
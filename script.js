document.addEventListener("DOMContentLoaded", () => {
    // Controllo che il database sia presente
    if (typeof animeDatabase === 'undefined') {
        console.error("Errore: 'animeDatabase' non trovato. Assicurati che ../dati.js sia caricato prima di questo script.");
        return;
    }

    animeDatabase.forEach(anime => {
        // PROCEDE SOLO SE tier ESISTE ED È DIVERSO DA UNA STRINGA VUOTA
        if (anime.tier && anime.tier.trim() !== "") {
            
            // Converte l'eventuale "s" in "S" per sicurezza
            const tierKey = anime.tier.trim().toUpperCase();
            
            // Trova la riga corrispondente (S, A, B, C, D, E)
            const contentDiv = document.querySelector(`.row[data-tier="${tierKey}"] .tier-content`);
            
            if (contentDiv) {
                const imgElement = document.createElement("img");
                imgElement.src = anime.img;
                imgElement.alt = anime.title;
                imgElement.title = anime.title;
                imgElement.loading = "lazy";
                
                contentDiv.appendChild(imgElement);
            }
        }
        // Se tier non c'è o è vuoto (""), lo script ignora l'anime e passa al successivo
    });
});
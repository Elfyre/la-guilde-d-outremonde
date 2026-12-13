/* =========================================================
   PLANNING — AFFICHAGE AUTOMATIQUE DE LA SEMAINE
   ========================================================= */

document.addEventListener("DOMContentLoaded", afficherSemaineActuelle);

function afficherSemaineActuelle() {
    const semaines = Array.from(
        document.querySelectorAll(".planning[data-date-debut]")
    );
    const titre = document.getElementById("planning-semaine-titre");

    if (!semaines.length) {
        if (titre) titre.textContent = "Aucun planning disponible.";
        return;
    }

    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    let semaineChoisie = semaines[0];

    semaines.forEach((semaine) => {
        const debut = dateLocale(semaine.dataset.dateDebut);
        const fin = new Date(debut);
        fin.setDate(fin.getDate() + 7);

        if (aujourdHui >= debut && aujourdHui < fin) {
            semaineChoisie = semaine;
        } else if (aujourdHui >= debut) {
            const debutChoisie = dateLocale(semaineChoisie.dataset.dateDebut);
            if (debut > debutChoisie) semaineChoisie = semaine;
        }
    });

    semaines.forEach((semaine) => {
        semaine.hidden = semaine !== semaineChoisie;
    });

    if (titre) {
        const debut = dateLocale(semaineChoisie.dataset.dateDebut);
        const fin = new Date(debut);
        fin.setDate(fin.getDate() + 6);
        titre.textContent = `Semaine du ${formaterDate(debut)} au ${formaterDate(fin)}`;
    }
}

function dateLocale(iso) {
    const [annee, mois, jour] = iso.split("-").map(Number);
    return new Date(annee, mois - 1, jour);
}

function formaterDate(date) {
    return date.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
    });
}

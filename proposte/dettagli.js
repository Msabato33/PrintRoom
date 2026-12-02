// Schede di dettaglio delle sei lavorazioni della pagina Abbigliamento.
// Sono indicazioni generali, come queste tecniche si comportano di solito: non sono ancora le regole di PrintRoom.
// Lavaggi, usi, minimo d'ordine, tempi, numero di colori e materiali veri vanno confermati dallo zio (vedi DA_CONFERMARE).
window.Dettagli = {
  ricamo: {
    aspetto: "Filo lucido o opaco secondo il filato, disegno leggermente in rilievo",
    tatto: "Compatto, con un lieve rilievo; il rovescio è rinforzato",
    lavaggi: "Molto resistente: regge i lavaggi frequenti senza sbiadire né staccarsi",
    rende: ["Polo, felpe, giacche e cappellini", "Loghi semplici, con pochi colori", "Capi che si lavano spesso, divise da lavoro"],
    evita: ["Dettagli molto piccoli e sfumature di colore", "Tessuti molto leggeri o elastici, che si arricciano"]
  },
  ricamo3d: {
    aspetto: "Rilievo marcato, quasi scolpito, con riflessi netti sul filo",
    tatto: "Pieno e imbottito, duro sotto le dita",
    lavaggi: "Resiste bene ai lavaggi; il rilievo si mantiene se non si stira sopra il ricamo",
    rende: ["Cappellini e berretti", "Felpe e giacche", "Scritte e simboli di buone dimensioni"],
    evita: ["Dettagli sottili e scritte piccole", "Magliette leggere, che il peso del ricamo tira", "Disegni con molti colori"]
  },
  patch: {
    aspetto: "Ordinato e preciso, con il bordo che incornicia il marchio",
    tatto: "Spesso e rigido, con il bordo in rilievo",
    lavaggi: "Molto resistente se cucita; con l'adesivo termico regge meno, meglio cucirla sui capi lavati spesso",
    rende: ["Giacche, capi da lavoro e divise", "Tessuti difficili da ricamare, come impermeabili o pelle", "Linee di capi con etichetta in vista"],
    evita: ["Magliette leggere ed elastiche, dove la toppa resta rigida", "Capi che devono essere molto morbidi"]
  },
  serigrafia: {
    aspetto: "Colori pieni e coprenti, con bordi netti",
    tatto: "Strato di inchiostro appena percepibile, più gommoso sulle superfici grandi",
    lavaggi: "Molto resistente se fissato bene a caldo; sulle superfici grandi può crepare un poco col tempo",
    rende: ["Tirature medie e alte", "Pochi colori, pieni e netti", "Magliette, felpe e borse in cotone"],
    evita: ["Fotografie e sfumature", "Piccole quantità: ogni colore richiede un telaio da preparare"]
  },
  dtf: {
    aspetto: "Colori vivi e uniformi, sfumature e dettagli fini, leggermente lucido",
    tatto: "Liscio, come una pellicola sottile; si sente di più nei disegni grandi",
    lavaggi: "Buona resistenza; meglio lavare a rovescio e a bassa temperatura, senza stirare sopra il disegno",
    rende: ["Molti colori e sfumature, anche in pochi pezzi", "Tessuti diversi: cotone, misti, sintetici", "Capi scuri e chiari"],
    evita: ["Grandi superfici piene su capi che devono respirare", "Capi stirati o asciugati a temperature alte"]
  },
  dtg: {
    aspetto: "Colori morbidi e sfumati, adatto a fotografie e immagini",
    tatto: "Quasi nullo: l'inchiostro entra nella fibra e il tessuto cambia poco",
    lavaggi: "Buono nei primi lavaggi, poi i colori possono schiarire; meglio lavare a rovescio e a bassa temperatura",
    rende: ["Immagini, fotografie e sfumature su cotone", "Pezzi singoli e piccole quantità", "Chi non vuole sentire il disegno sul capo"],
    evita: ["Tessuti sintetici", "Capi molto scuri, se non si dà un fondo bianco", "Tirature alte"]
  }
};
window.DA_CONFERMARE = "Indicazioni su lavaggi e usi, minimo d'ordine, tempi, colori e materiali: da confermare con PrintRoom";

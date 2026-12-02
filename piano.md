# Sito di PrintRoom
Aggiornato: 2026-12-01
Fase attuale: 4, pagine e testi (fase 1 in attesa dell'ok dello zio; fase 3 sospesa)
Prossimo passo: chiedere allo zio quali tecniche fa e mostrargli il prototipo; foto macro vere dei lavori. Prima di ogni acquisto: riprendere la fase 3

## Cosa fa l'attività (parole dette in chat il 2026-11-29, bozza da approvare)
- Esperienza ventennale nella stampa di packaging personalizzato.
- Segue il marchio del cliente per tutta la fase di promozione: per esempio espositori, astucci particolari per t-shirt e cappellini.
- Il centro è il brand, come vocazione aziendale.
- Fa anche abbigliamento professionale, con minimi d'ordine bassi grazie alle nuove tecnologie di stampa e ricamo su tessuto.
- Personalizza anche singoli pezzi per eventi privati: compleanni, addii al celibato, feste private, nascite.
- Clienti (da confermare): aziende per brand, packaging e abbigliamento professionale; privati per gli eventi.

## Decisioni prese
- 2026-11-29: il sito si basa sulla qualità del prodotto e della stampa, anche per il brand stampato su abbigliamento di alta qualità — è il messaggio principale — detto da Mario in chat
- 2026-11-29: il visitatore chiede un preventivo con modulo che arriva via email (solo dati, senza file), oppure scrive su WhatsApp, dove può allegare la foto con l'idea di stampa. Chatbot o risposte automatiche più avanti — detto da Mario in chat
- 2026-11-29: niente caricamento file sul sito — meno rischi e meno costi — Mario
- 2026-11-29: niente login — Mario
- 2026-11-29: nessun pagamento online, solo preventivi — Mario
- 2026-11-29: strada scelta: WordPress (non il sito fatto a mano consigliato, che costava meno) — preferenza di Mario; spesa da approvare dallo zio
- 2026-11-29: piano Hosting per WordPress base di Aruba; aggiornamenti curati da Mario (automatici attivi, pochi plugin, controllo settimanale) — Mario
- 2026-11-29: printroom.it e theprintroom.it risultano già registrati (controllo DNS). Senza record DNS: printroomlab.it, print-room.it, theprintroomlab.it, printroomparma.it (probabilmente liberi, da confermare su Aruba).
- 2026-11-29: dominio proposto allo zio: printroomlab.it (da confermare libero su Aruba, non ancora comprato) — Mario
- 2026-11-29: la pagina si chiama "Abbigliamento" (senza "professionale") e parla a chi crea un marchio e a chi veste il lavoro con capi di alta qualità — Mario
- Il piano base indica: WordPress preinstallato, dominio, certificato SSL, 5 caselle email, backup giornalieri (hosting.aruba.it/wordpress, 2026-11-29).
- 2026-11-29: il proprietario del sito è lo zio di Mario; Mario lo segue nella creazione. Spese e account sono dello zio (corregge la risposta "sono io") — Mario
- 2026-11-29: l'esperienza è dello zio, che ha lavorato in tipografie — Mario
- 2026-11-29: il sito lo aggiorna Mario, con Claude — Mario
- 2026-11-29: per partire si usa l'opzione più economica per andare online (cifra da confermare dallo zio) — Mario
- 2026-11-29: oggi non c'è niente online (né social né scheda Google) — Mario
- 2026-11-29: index.html è un prototipo statico della home da far vedere allo zio, non il sito vero (che resta su WordPress). Dentro: colori e simbolo provvisori dalla bozza logo v4 c1, font Archivo da Google Fonts (nel sito vero vanno salvati sul sito), modulo e WhatsApp finti, noindex — Mario
- 2026-11-29: navigazione a pagine separate: la home spiega l'azienda, cosa può fare, le lavorazioni e i minimi d'ordine; ogni sezione ha la sua pagina (packaging, abbigliamento, eventi, chi-siamo, preventivo). Stile e codice comuni in stile.css e script.js; le pagine interne si rigenerano con script/monta-pagine-printroom.py — Mario
- 2026-11-29: nuovo aspetto del prototipo, più professionale e morbido: angoli arrotondati, bottoni a pillola, testata fissa semitrasparente, menu a scomparsa da telefono, dissolvenza tra le pagine; in home sezioni a foto piena con testo sopra e foto che scorre più lenta del testo (ferme con "riduci movimento") — Mario
- 2026-11-29: design scuro "lounge": sfondo espresso, bordeaux e marrone tabacco, accento caramello, titoli in Fraunces (serif morbido), testo in Archivo. Contrasti misurati, tutti sopra i minimi WCAG. Il logo resta con l'arancio della bozza: se lo zio sceglie questo stile, i colori del logo vanno riallineati alla palette — Mario
- 2026-11-29: foto del prototipo prese da StockSnap (CC0), elenco e fonti in img/FONTI.md. Sono provvisorie e segnate "Foto provvisoria": sul sito pubblicato vanno le foto vere dei lavori — Mario
- 2026-11-29: tolto il video di sfondo messo in home lo stesso giorno; torna la foto provvisoria "per il momento" — Mario
- 2026-11-29: prototipo online su https://msabato33.github.io/PrintRoom/ (GitHub Pages, repository pubblico Msabato33/PrintRoom, solo i file del sito, senza note interne). Gli aggiornamenti vanno ricaricati a mano o con Claude — Mario
- 2026-11-29: in home, sotto l'immagine di apertura, la sezione "Dalla tua idea a casa tua" in 4 fasi (idea su stoffa, packaging se serve, preventivo completo, prodotto a casa). Spedizione: zone, tempi e costo da confermare — Mario
- 2026-11-29: preventivo in 24 ore, scritto in home e nella pagina Preventivo. Da confermare con lo zio se valgono anche nel fine settimana — Mario
- 2026-11-29: niente riquadri con cornice (foto e fasce a tutta larghezza); si cambia pagina solo dalla barra in alto, nessun link o bottone verso altre pagine nei contenuti e nel piè di pagina (restano WhatsApp, Privacy e Cookie); tolti dalla home i pannelli Lavorazioni e Minimi d'ordine — Mario
- 2026-11-29: tolte dalla home le sezioni Packaging e brand, Abbigliamento, Eventi privati e Lavorazioni e minimi; la home è apertura, 4 fasi, introduzione e invito WhatsApp — Mario
- 2026-11-29: in home la foto di apertura si dissolve scorrendo e le 4 fasi compaiono una alla volta, in grande e senza riquadri (ferme e tutte visibili con "riduci movimento") — Mario
- 2026-11-29: in home l'immagine di apertura riempie lo schermo e passa dietro la barra di navigazione, appena sfocata in cima e molto sfocata quando si scende — Mario
- 2026-11-29: barra senza sfondo sulla foto iniziale (resta sfocata scendendo); voci selezionabili con effetto vetro 3D lucido al passaggio del mouse — Mario
- 2026-11-29: voci del menu squadrate, in maiuscolo spaziato, con crocini d'angolo sulla pagina attiva e al passaggio del mouse — Mario
- 2026-11-29: menu in stile sobrio, sostituisce vetro 3D e forme squadrate con crocini (giudicati troppo giocosi): linea sottile che scorre sotto la voce, le altre si attenuano, Preventivo con filo che si riempie — Mario
- 2026-11-29: dietro le 4 fasi una luce calda uguale da sinistra e da destra, che si spegne prima del centro per non disturbare la lettura — Mario
- 2026-11-29: in home l'apertura è la macro dell'ago che ricama sulla felpa (video generato da Mario con Hailuo/MiniMax, solo la parte di cucitura), avanza con lo scorrimento; segnata come dimostrativa, watermark lasciato. Prima di pubblicare controllare la licenza per uso commerciale. Il logo del video è diverso da quello nella barra — Mario
- 2026-11-29: apertura più fluida (55 fotogrammi) con zoom progressivo sull'ago prima delle fasi. Serve il file originale scaricato da Hailuo con il piano a pagamento: la copia ritagliata ricevuta non è stata usata — Mario
- 2026-11-29: home da telefono con regole proprie (testi più piccoli, scorrimento più corto, 28 fotogrammi leggeri in cucitura/m, adattamento a schermi bassi e orizzontale); la versione da computer non cambia — Mario
- 2026-11-30: tolto il video di cucitura dalla home; torna la foto provvisoria che si dissolve scorrendo. Eliminati i fotogrammi; le regole per telefono restano — Mario
- 2026-11-30: testo di apertura scelto: "Hai un’idea? La mettiamo su stoffa." e sotto "Stampa e ricamo su abbigliamento di qualità per il tuo brand." (da dimostrare con marche e tessuti). Gli altri testi della home si sistemano uno alla volta, scendendo — Mario
- 2026-11-30: carattere del testo di apertura: Jost maiuscolo spaziato, peso 400 (scelto fra 7 prove). Il resto del sito usa ancora Fraunces e Archivo — Mario
- 2026-11-30: testo di apertura senza grassetto; nessun punto alla fine dei testi del sito (restano i punti interni e i punti di domanda) — Mario
- 2026-11-30: un solo carattere in tutto il sito, Jost (titoli sottili maiuscoli spaziati, testo leggero). Sostituisce Fraunces e Archivo. Nel sito vero il font va salvato sul sito — Mario
- 2026-11-30: la luce delle 4 fasi prosegue sotto e chiude con un blocco centrato; testo di chiusura ancora da scrivere (per ora quello sul marchio) — Mario
- 2026-11-30: fra la fase 4 e la chiusura la luce è una sola, ferma, che cresce dai lati verso il centro seguendo lo scorrimento; il testo affiora senza salire — Mario
- 2026-11-30: il titolo di chiusura affiora scendendo, è al 115% quando è al centro dello schermo e poi si riduce — Mario
- 2026-11-30: nuova foto di apertura, scura (piedino e filo su tessuto nero, Unsplash), scelta da Mario fra quattro; provvisoria. È una macchina da cucire, non da ricamo
- 2026-12-01: preparate 3 proposte per l'apertura della pagina Abbigliamento (proposte/abbigliamento-a, -b, -c.html): campionario a strisce, lente sulla maglia, telaio da ricamare col mouse. Lavorazioni disegnate al computer; elenco tecniche da confermare con lo zio. In attesa della scelta; abbigliamento.html non toccata, niente pubblicato. Rigenerare con script/monta-proposte-abbigliamento.py
- 2026-12-01: scelta la proposta A (campionario) per l'apertura di Abbigliamento, al posto della foto; tessuto, ricami e stampe ridisegnati con luce e rilievo (proposte/tecniche.js). Da caricare su GitHub anche la cartella proposte/ (fatto il 2026-12-01) — Mario
- 2026-12-01: al passaggio del mouse sul logo in barra compare una lastra di vetro in rilievo con un riflesso, per far capire che porta in home — Mario
- 2026-12-01: prototipo online aggiornato (commit c63b6ea): campionario in Abbigliamento, correzioni per telefono e vetro sul logo. Caricate solo abbigliamento.html, stile.css e i tre file in proposte/ — ok di Mario
- 2026-12-02: scartate le proposte minimaliste D ed E (eliminate). Resta il campionario: i campioni sono cliccabili (segno + sul campione, "Apri la scheda" sotto il testo) e aprono sotto una scheda dettagliata della lavorazione, con movimento verso il basso in stile iOS. In cima alla scheda una barra fissa con le sei lavorazioni, quella letta è evidenziata, e si può passare a un'altra o chiudere. I testi delle sei lavorazioni (proposte/dettagli.js) sono descrizioni generali delle tecniche: minimo d'ordine, tempi, colori e materiali vanno confermati dallo zio — Mario
- 2026-12-02: scheda riorganizzata: tolta la sezione 'Da sapere' e l'etichetta 'Stampa 01/06'; testo più leggibile. Gli esempi 3D provati sono stati eliminati su richiesta di Mario. Testi generali, da confermare con lo zio. Non pubblicato
- 2026-12-02: scheda rifatta dal lato tecnico: via 'Come si fa' e la descrizione, nome della lavorazione in evidenza; sezioni Aspetto e tatto, Lavaggi, Dove rende meglio, Meno adatto. Indicazioni su lavaggi e usi generali, da confermare con lo zio (valgono come bozza). Non pubblicato
- Limite tecnico: un link WhatsApp precompila solo il testo, la foto la allega il cliente nella chat.

## Costi
| Voce | Costo | Primo anno / rinnovo | Fonte e data |
|---|---|---|---|
| Hosting per WordPress Aruba (base, dominio compreso) | a partire da 11,90 € + IVA, poi da 49,99 € + IVA | primo anno / rinnovo | hosting.aruba.it/wordpress, 2026-11-29 |
| Hosting Gestito per WordPress Aruba (alternativa) | a partire da 14,90 € + IVA, poi da 79,00 € + IVA | primo anno / rinnovo | hosting.aruba.it/wordpress, 2026-11-29 |
| Modulo email | da scegliere (plugin WordPress, con la posta compresa) | | fase 7 |

## Account (solo nomi e intestatari, MAI password)
| Servizio | Intestato a | Email usata | Verifica in due passaggi | Chi altro ha accesso |

## Sicurezza
| Fase | Domanda | Risposta | Rischio aperto? | Cosa si fa, entro quando |
| 1 | Quali dati raccoglie il sito? | Dati base di contatto dal modulo (campi esatti da confermare); foto solo via WhatsApp | Sì: dati personali, e Meta per WhatsApp | Informativa privacy, solo campi necessari, protezione antispam, cancellazione dei dati vecchi: prima di pubblicare |
| 1 | Qualcuno deve fare login? | No | No | Niente |
| 1 | Ci sono pagamenti online? | No, solo preventivi | No | Niente |
| 2 | Chi aggiorna il software, e quanto spesso? | Mario, ogni settimana, con aggiornamenti automatici attivi | Sì, se i controlli saltano | Pochi plugin, aggiornamenti automatici, pannello con password unica e verifica in due passaggi |
| 2 | Dove sono tenuti i dati? | La pagina di Aruba cita data center Rating 4 in Italia | Da confermare sulle condizioni del piano | Controllare prima dell'acquisto e scriverlo nell'informativa |
| 3 | Verifica in due passaggi sull'email dello zio? | No o non si sa | Sì | Lo zio la attiva prima di comprare il dominio e creare gli account |
| 3 | Account intestati allo zio, password, altri accessi | Fase saltata su richiesta di Mario il 2026-11-29, domande senza risposta | Sì | Da riprendere prima di comprare dominio e hosting: intestatario ed email, gestore di password, chi altro accede |

## Da chiedere al proprietario
- Partita IVA: al 2026-11-29 non c'è. Lo zio sente il commercialista prima della pubblicazione (se e quando aprirla, cosa va indicato sul sito).
- Conferma dei clienti: aziende e privati, e quali contano di più.
- Conferma dallo zio: i vent'anni sono i suoi, nelle tipografie, anche sul packaging personalizzato? Vuole comparire sul sito?
- Approvazione della descrizione, delle spese e della pubblicazione.
- Profilo dell'attività su Google: oggi non c'è, da creare quando si va online (sentito il commercialista).
- Ok dello zio sulla spesa: opzione più economica all'inizio.
- Scelta del logo (bozze in Website/logo/).
- Città in cui lavora (serve per testi e ricerche locali).
- Verifica del marchio "Print Room" (UIBM o consulente) prima di stampare il logo.
- Foto vere dei lavori: al 2026-11-29 non ci sono, da fare (lista sotto).
- Prove della qualità: marche e tessuti dei capi, tecniche di stampa e ricamo, controlli.
- Emerse dal prototipo: tecniche di stampa (packaging e tessuto) e dettagli del ricamo, minimo d'ordine per packaging ed espositori, cosa si personalizza per gli eventi e con quanto anticipo ordinare, minimo d'ordine per l'abbigliamento, se il preventivo è gratuito, numero WhatsApp dell'attività, email dell'attività.

## Foto da fare
- Packaging: 3-4 lavori (espositori, astucci per t-shirt e cappellini), intero e dettaglio di stampa e chiusura.
- Abbigliamento (marchi e lavoro): 3-4 capi, intero, indossato e dettaglio di ricamo e stampa.
- Eventi privati: 2-3 pezzi singoli.
- Laboratorio: macchine al lavoro e mani sul prodotto, 3-4 scatti.
- Come: telefono con lente pulita, luce di una finestra senza flash, stesso sfondo neutro, orizzontale e verticale, file originali (non mandati via WhatsApp, che li comprime).
- Permesso scritto per persone riconoscibili e marchi di clienti.

## Pagine (proposta del 2026-11-29, da approvare)
- Home (/)
- Packaging e brand (/packaging)
- Abbigliamento (/abbigliamento): per chi crea un proprio marchio e per chi vuole capi personalizzati di alta qualità per il lavoro
- Eventi privati (/eventi)
- Chi siamo (/chi-siamo)
- Preventivo e contatti (/preventivo)
- Nel piè di pagina: Privacy (/privacy) e Cookie (/cookie)
- Pagina Lavori (galleria) più avanti, quando ci sono abbastanza foto.
- Pulsante WhatsApp su tutte le pagine.

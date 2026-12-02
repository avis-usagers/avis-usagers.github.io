/* LES DIX QUESTIONS DU JEU (Hugo, 02/12) — à l'identique de sa liste ; l'ordre des réponses est mélangé une fois pour
   toutes ici (b : la bonne, 0 = A). Partagées par l'écran (animateur.html) et les téléphones (index.html). */
var QUESTIONS = [
 { q: "Dans la Rome antique, « exposer » un enfant, c’est :",
   r: ["le montrer au forum", "l’inscrire sur une liste d’aide", "l’abandonner dans un lieu public ou isolé", "le confier à une nourrice"], b: 2 },
 { q: "Quel hôpital d’enfants trouvés ouvre à Florence en 1445 ?",
   r: ["Les Innocenti", "Le Saint-Esprit", "Les Enfants-Rouges", "Santa Creu"], b: 0 },
 { q: "Au Moyen Âge, que glisse-t-on sur l’enfant abandonné pour signaler qu’il est baptisé ?",
   r: ["Une médaille", "Un ruban rouge", "Une pièce", "Un billet ou un peu de sel"], b: 3 },
 { q: "En quelle année l’autorité parentale remplace-t-elle la puissance paternelle ?",
   r: ["1889", "1970", "1958", "2007"], b: 1 },
 { q: "Depuis 1983, qui décide et finance l’aide sociale à l’enfance ?",
   r: ["L’État", "La commune", "Le département", "La région"], b: 2 },
 { q: "Dans la pyramide de l’Anesm, quel est le degré le plus haut ?",
   r: ["La concertation", "La codécision", "La consultation", "L’expression"], b: 1 },
 { q: "Combien de barreaux compte l’échelle de Roger Hart ?",
   r: ["4", "5", "10", "8"], b: 3 },
 { q: "Combien de places compte le service étudié ?",
   r: ["6", "8", "14", "24"], b: 0 },
 { q: "De quelle couleur était le cheval blanc d’Henri IV ?",
   r: ["Gris pommelé", "Blanc", "Noir", "Alezan"], b: 1 },
 { q: "Combien de temps a duré la guerre de Cent Ans ?",
   r: ["100 ans", "99 ans", "116 ans", "101 ans"], b: 2 }
];
var DUREE = 20;   // secondes par question

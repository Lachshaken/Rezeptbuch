/* ============================================================
   REZEPTBUCH — script.js
   ------------------------------------------------------------
   NEUES REZEPT HINZUFÜGEN:
   1. Bild in den Ordner "images/" legen (z. B. images/lasagne.jpg)
   2. Unten im Array RECIPES einen neuen Block ergänzen:

      {
        title: "Lasagne",
        category: "Hauptgericht",     // muss zu CATEGORIES passen
        badge: "Klassiker",           // optional, Pille auf dem Bild
        image: "images/lasagne.jpg",
        time: "60 Min",
        portions: "4 Portionen",
        ingredients: ["Nudelplatten", "Hackfleisch", "..."],
        steps: ["Schritt 1 ...", "Schritt 2 ..."]
      },

   Mehr ist nicht nötig – Zählung, Filter und Suche laufen automatisch.
   ============================================================ */

const CATEGORIES = [
  "Alle Rezepte",
  "Hauptgerichte",
  "Frühstück",
  "Suppen",
  "Beilagen",
  "Dips",
  "Dessert",
  "Drinks"
];

const RECIPES = [
 {
    title: "Geröstete Möhren mit Granatapfel",
    category: "Beilagen",
    badge: "Veggi",
    image: "images/Moehren.jpeg",
    time: "30 Min",
    portions: "6 Portionen",
    ingredients: [
      "1kg (kleine, junge) Möhren",
      "3 TL Honig",
      "20g Butter",
      "1 EL Olivenöl",
      "Korianderblätter",
      "60g Granatapfelkerne",
      "2 TL Zitronensaft",
      "2 EL Harissapaste (wenn spicy gewünscht)",
      "Salz"
    ],
    steps: [
      "Backofen auf 230 C (Umluft) vorheizen.",
      "Möhren schälen und (wenn gewöhnliche Möhren) in Stifte Vierteln.",
      "In einer großen Schüssel Honig, wahlweise Harissapaste, zerlassene Butter, Öl und etwas Salz verrühren und mit den Möhren vermischen.",
      "Möhren auf einem Blech verteilen und 12-14 Minuten im Ofen rösten, bis sie zu bräunen beginnen. Sie sollten nicht zu dicht nebeneinander liegen.",
      "Zum Servieren die Möhrchen mit den Granatapfelkernen, grob gehackten Korianderblättern und etwas Zitronensaft mischen und servieren.",
    ]
  },    
   {
    title: "eSüs-salziger Cheesecake mit Kirschen",
    category: "Dessert",
    badge: "Signature",
    image: "images/Ottolenghi_Cheesecake.jpeg",
    time: "20 Min",
    portions: "6 Portionen",
    ingredients: [
      "100g Feta",
      "300g Doppelrahmfrischkäse",
      "155g Zucker",
      "1 Bio-Zitrone (Abrieb)",
      "130g Schlagsahne",
      "100g blanchierte Haselnusskerne",
      "30g Butter",
      "80g gemahlene Mandeln",
      "1 EL schwarzer Sesam (oder weiß)",
      "300g gefrohrene Kirschen",
      "2 Sternanis",
      "1 Bio-Orrange (3 Streifen Schale)",
      "Salz"
    ],
    steps: [
      "Feta in einer großen Schüssel so gut wie möglich zerdrücken. Frischkäse, 40g Zucker und 1 TL Abrieb der Zitronenschale hinzufügen und alles gründlich vermengen. Die Sahne dazugeben und die Mischung aufschlagen, bis sie dick und formbeständig ist. Bis zur Verwendung in den Kühlschrank stelllen.",
      "Den Backofen auf 180 C (Umluft) vorheizen.",
      "Für den Crumble die Haselnüsse grob hacken und mit der kalten Butter, den gemahlenen Mandeln und 25g Zucker in eine Schüssel geben und mit den Fingerspitzen so vermengen, dass eine krümelige Masse entsteht. Sesam und eine kräftige Prise Salz hinzugeben und auf einem Backblech verteilt etwa 12 Minuten im Ofen goldbraun backen.",
      "Für das Kompott die Kirschen, 90g Zucker, Sternanis und Orangenschale in einem Topf bei mittlerer bis starker Hitze zum kochen bringen und 10-15 Minuten garen, bis die Mischung dicklich wird (dickt beim Abkühlen noch weiter ein). Im Anschluss abkühlen lassen und Sternanis und Orangenschale entfernen.",
      "Zum Servieren einen großen Löffel der Käsecreme in einer Schüssel anrichten, das Kompott darüber löffeln und mit dem Crumble toppen. Wahlweise noch mit ein paar Tropfen Olivenöl garnieren.",
    ]
  },  
  {
    title: "Tortellini-Suppe",
    category: "Hauptgerichte",
    badge: "Meat",
    image: "images/Tortellini_Suppe.jpeg",
    time: "30 Min",
    portions: "4 Portionen",
    ingredients: [
      "1 große Packung Käse-Torttelini",
      "400g Hackfleisch",
      "1/2 Selleri",
      "3 Möhren",
      "1 Zwiebel",
      "1L Brühe",
      "Tomatenpaste",
      "200ml Kochsahne",
      "200g frischer Spinat",
      "etwas Mehl",
      "etwas Parmesan",
      "Pfeffer",
      "Salz"
    ],
    steps: [
      "Zwiebel würfeln, Karotten schälen und in Halbmonde schneiden, Selleri kleinschneiden. Spinatblätter waschen.",
      "Zwiebel in einer großen Pfanne kurz anbraten bevor das Hackfleich hinzugefügt wird. Mit Pfeffer und Salz würzen.",
      "Wenn das Fleisch fast komplett braun ist die Katorren und den Selleri hinzufügen und etwa 5 weitere Minuten braten. Etwas Tomatenpaste untermischen.",
      "Im Anschluss etwas Mehl hinzufügen und alles etwa 1 Minute umrühren, damit es eindickt.",
      "Brühe hinzugeben, kurz aufkochen lassen und das ganze dann etwa 15 Minuten bei reduzierter Hitze köcheln lassen.",
      "Kochsahne, Tortellini und Spinat unterheben und weitere 3 Minuten kochen.",
      "Auf Teller anrichten und mit etwas geriebenen Parmesan bestreuen.",
    ]
  },  
   {
    title: "weihnachtliches Handbrot",
    category: "Hauptgerichte",
    badge: "Quick",
    image: "images/Handbrot.jpeg",
    time: "20 Min",
    portions: "4 Portionen",
    ingredients: [
      "1 fertiger Pizzateig",
      "geriebener Mozzarrella",
      "(veggi) Speckwürfel",
      "1 kleine Dose Mais",
      "1 Lauchzwiebel",
      "1 Becher saure Sahne",
      "Knoblauchpulver",
      "Pfeffer",
      "Salz"
    ],
    steps: [
      "Ofen auf 200 C Ober- und Unterhitze vorheizen. Pizzateig auf einem Blech ausbreiten.",
      "In der Mitte des Teigs horizontal Mozzarella, veggi Speckwürfel und Mais verteilen. Beide kurzen Seiten leicht einklappen, dann eine der langen Seiten auf die bereits platzierten Zusaten legen.",
      "Erneut Mozzarella, veggi Speckwürfel und Mais auf der nun zugeklappten Mitte verteilen und anschließend mit der zweiten langen Seite schließen. Wenn fertig, Rolle in 4-5 einzelne Teile leicht eindrücken mit, um die Stücke abzugrenzen. Jedes Stück oben mit einem diagonalen Schnitt anschneiden.",
      "Handbrot ca. 20-25 Minuten im Ofen backen.",
      "In der Zwischenzeit Saure Sahne mit Knoblauch, Pfeffer und Salz vermengen. Lauch in Ringe schneiden.",
      "Fertiges Handbrot mit saurer Sahne und Lauchzwiebeln toppen.",
    ]
  },  
   {
    title: "Weiße Bohnen-Tomaten Pfanne mit Auberginen",
    category: "Hauptgerichte",
    badge: "High Protein",
    image: "images/Bohnen_Aubergine.jpeg",
    time: "35 Min",
    portions: "2 Portionen",
    ingredients: [
      "2 Tomaten",
      "getrocknete Tomaten",
      "250g weiße Bohnen",
      "1 Lauchzwiebel",
      "1 Aubergine",
      "Spinat",
      "1 Knoblauchzehe",
      "Honig",
      "Sojasauce",
      "Tomatenmark",
      "Sahne oder Joghurt",
      "Pfeffer",
      "Salz",
      "Brot",
      "Öl",
      "Parmesan",
      "optional: Veggi Geschnezeltes"  
    ],
    steps: [
      "Aubergine in Würfel schneiden, mit Honig, Sojasauce, etwas Öl, Pfeffer und Salz vermischen. Zusammen mit der geschälten Knoblauchzehe im Ofen rösten.",
      "Währenddessen Tomaten und Lauchzwiebeln klein schneiden und mit etwas Öl in der Pfanne anbraten, bis die Tomaten zergehen. Getrocknete Tomaten schneiden und hinzugeben und mit etwas Tomatenmark verfeinern.",
      "Weiße Bohnen abgießen und nach etwas Zeit in die Pfanne geben. Joghurt oder Sahne verwenden, um Mischung cremig zu machen. Knoblauch aus dem Ofen mit in die Pfanne pressen.",
      "Frischen Spinat für die letzten Minuten hinzugeben bis er zerfällt und noch einmal kräftig salzen und pfeffern.",
      "Auf Tellern anrichten, mit Aubergine und etwas Parmesan toppen und dazu eine Scheibe Brot reichen.",
      "Wahlweiße noch vegetarisches Geschnezeltes anbraten und untermischen.",
    ]
  },  
   {
    title: "Glasnudelsalat",
    category: "Hauptgerichte",
    badge: "Veggi",
    image: "images/Glasnudelsalat.jpeg",
    time: "20 Min",
    portions: "3 Portionen",
    ingredients: [
      "xg Glasnudeln",
      "xg xxx"
    ],
    steps: [
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
    ]
  },
  {
    title: "Hühnersuppe",
    category: "Hauptgerichte",
    badge: "Meat",
    image: "images/Huehnersuppe.jpeg",
    time: "90 Min",
    portions: "4 Portionen",
    ingredients: [
      "xg xxx",
      "xg xxx"
    ],
    steps: [
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
      "xxx.",
    ]
  },
     {
    title: "Omlett mit karamelisierten Zwiebeln",
    category: "Frühstück",
    badge: "Veggi",
    image: "images/Omlett.jpeg",
    time: "10 Min",
    portions: "2 Portionen",
    ingredients: [
      "3 Eier",
      "1/4 Zwiebel",
      "Frühlingszwiebel",
      "Feta oder Hirtenkäse",
      "Chili",
      "Salz",
      "Pfeffer"
    ],
    steps: [
      "Zwiebeln in Streifen und Frühlingszwiebeln in Ringe schneiden.",
      "Zwiebeln in einer Pfanne anbraten, etwas Zucker hinzufügen, damit die Zwiebeln karamelisieren. Kurz anbraten und mit Chilisoße verfeinern. Frühlingszwiebeln hinzugeben und Feta reinkrümeln.",
      "Eier hinzugeben und mit Deckel braten bis das Omlett von unten braun ist. Wenn fertig zuklappen und servieren.",
    ]
  },
   {
    title: "Veggi Peanut Butter Beef Udon",
    category: "Hauptgerichte",
    badge: "Veggi",
    image: "images/UdonBowl.jpeg",
    time: "20 Min",
    portions: "2 Portione",
    ingredients: [
      "400g Udon-Nudeln",
      "400g Veggi Hackfleisch",
      "3 EL Erdnussbutter",
      "1 TL Zucker",
      "2 Knoblauchzehen",
      "150ml heißes Nudelwasser",
      "Sesamöl",
      "2 EL Sojasoße",
      "2 Möhren",
      "Koriander",
      "1 Limette"
    ],
    steps: [
      "Möhren raspeln, Koriander hacken, Knoblauch pressen.",
      "Udon-Nudeln ca. 3 Minuten lang in gesalzenem Wasser kochen und etwas Nudelwasser abschöpfen.",
      "In einer heißen Pfanne (vegetarisches) Hackfleisch in Sesamöl anbraten, Knoblauch für 30 Sekunden hinzufügen und dann mit Sojasoße ablöschen. Beiseite stellen.",
      "Erdnussbutter in die Pfanne geben, mit etwas Nudelwasser verrühren bis sie cremig wird. Sesamöl, Sojasoße und Zucker unterrühren.",
      "Fertige Udon-Nudeln in die Soße geben und verrühren. Ggf. weiteres Nudelwasser hinzugeben.",
      "Auf Teller anrichten: Udon, Hackfleisch oben drauf, Möhren, Koriander, Sesam & Limette dazu.",
    ]
  },
     {
    title: "Spaghetti Carbonara",
    category: "Hauptgerichte",
    badge: "Meat",
    image: "images/Carbonara.jpeg",
    time: "20 Min",
    portions: "2 Portion",
    ingredients: [
      "Spaghetti",
      "4 Eigelb",
      "Parmesan",
      "Guancale",
      "Pfeffer",
      "Salz",
      "Öl"
    ],
    steps: [
      "Nudeln nach Anweisung kochen und dabei etwas Nudelwasser abschöpfen.",
      "In einer Schüssel das Eigelb mit dem Parmesan ordentlich vermischen. Etwas Öl und Nudelwasser hinzufügen, damit es cremig wird. Mit Salz & Pfeffer würzen.",
      "Guancale in einer Pfanne mit Öl anbraten. Nudeln hinzufügen und warm werden lassen. Temperatur herunterstellen, Carbonara Soße hinzufügen und mit dem Deckel kurz in der Pfanne lassen, damit die Soße sich bindet.",
      "Noch einmal mit Pfeffer und Slaz würzen und auf Tellern anrichten.",
    ]
  },
   {
    title: "London Fog",
    category: "Drinks",
    badge: "Tea",
    image: "images/LondonFog.jpeg",
    time: "5 Min",
    portions: "1 Portion",
    ingredients: [
      "Schwarztee",
      "Milch oder Hafermilch",
      "Lavendel- oder Veilchensirup"
    ],
    steps: [
      "Schwarztee 5 Minuten ziehen lassen, Schuss Milch und Sirup hinzufügen.",
    ]
  },
   {
    title: "Whipped Feta",
    category: "Dips",
    badge: "Veggi",
    image: "images/Fetacreme.jpeg",
    time: "15 Min",
    portions: "5 Portionen",
    ingredients: [
      "400g Feta",
      "6 EL griechischer Joghurt",
      "2 EL Frischkäse",
      "etwas Zitronensaft",
      "4 EL Olivenöl",
      "Pistazien",
      "1 Zehe Knoblauch",
      "Salz",
      "Pfeffer",
      "Oregano",
      "Chiliflocken"
    ],
    steps: [
      "Feta zerbröseln und mit Joghurt, Frischkäse, spritzer Zitronensaft, Olivenöl und Knoblauch im Mixer cremig rühren. Eventuell mit etwas Wasser nachhelfen.",
      "Masse in eine Schüssel geben und mit Salz, Pfeffer und Oregano abschmecken.",
      "Pistazien zerhacken und in einer Pfanne ohne Zugabe von Öl anbraten. Im Anschluss zum garnieren auf die fertige Fetacreme geben und ggf. noch ein paar Chiliflocken hinzufügen."
    ]
  },
     {
    title: "Jus du Maison",
    category: "Drinks",
    badge: "No alcohol",
    image: "images/jusmaison.jpeg",
    time: "5 Min",
    portions: "2 Gläser",
    ingredients: [
      "Apfelsaft",
      "Gurkensaft",
      "Zitrone"
    ],
    steps: [
      "Gegebenenfalls ist ein Entsafter notwendig.",
      "Apfelsaft und Gutkensaft im Verhältnis 50:50 mischen, etwas Zitrone hinzufügen.",
      "Et voilà. Schmeckt nach Orangen-Karotten-Saft."
    ]
  },
       {
    title: "Erdbeer Milkshake",
    category: "Drinks",
    badge: "No alcohol",
    image: "images/StrawberryMilkshake.jpeg",
    time: "5 Min",
    portions: "2 Gläser",
    ingredients: [
      "Erdbeeren",
      "Eiswürfel",
      "Milch",
      "Joghurt",
      "Sahne",
      "Milkaaufschnitt"
    ],
    steps: [
      "Erdbeeren, Naturjoghurt, Eiswürfel und etwas Milch im Mixer mixen.",
      "Etwas warm gewordenen Milkaaufschnitt im Glas verteilen, Milkshake hinzufügen und mit Sahne toppen."
    ]
  },
  {
    title: "Eingelegter Feta mit Oliven",
    category: "Beilagen",
    badge: "Veggi",
    image: "images/eingelegter_Feta.jpeg.png",
    time: "10 Min",
    portions: "5 Portionen",
    ingredients: [
      "Feta",
      "Oliven",
      "Olivenöl",
      "1 Zehe Knoblauch",
      "Limettensaft",
      "Basilikum",
      "Oregano"
    ],
    steps: [
      "Feta in Würfel schneiden, Oliven halbieren, Knoblauch pressen.",
      "Alle Zutaten nach einem freien Mischverhältnis in ein gefäß geben und mit Olivenöl, Knoblauch und den Gewürzen toppen. Mit Limettensaft abschmecken.",
    ]
  },
     {
    title: "Burrata-Tomaten-Feigen-Salat",
    category: "Hauptgerichte",
    badge: "Veggi",
    image: "images/tomatefeigesalat.jpeg",
    time: "15 Min",
    portions: "2 Portionen",
    ingredients: [
      "2 Fleischtomaten",
      "2 Feigen",
      "1 Burrata",
      "Basilikumblätter",
      "Pinienkerne",
      "Öl",
      "Balsamico",
      "Salz",
      "Pfeffer"
    ],
    steps: [
      "Fleischtomaten und Feigen in Scheiben schneiden und gefächert mit den Basilikumblättern auf dem Teller anrichten.",
      "Burrata in die Mitte legen, Pinienkerne anbraten und darauf verteilen und mit Öl und Balsamico toppen.",
      "Mit Pfeffer und Salz verfeinern."
    ]
  },
  {
    title: "Halloumi Carbonara",
    category: "Hauptgerichte",
    badge: "Veggi",
    image: "images/fehlt.jpeg",
    time: "30 Min",
    portions: "2 Portionen",
    ingredients: [
      "Spaghetti",
      "3 Eier",
      "Parmesan gerieben",
      "Halloumi",
      "Öl",
      "1 Zehe Knoblauch",
      "Pfeffer",
      "Salz",
      "Muskat",
      "Honig"
    ],
    steps: [
      "Nudeln kochen, Halloumi in Würfel schneiden und in einer Pfanne mit zugabe von Honig braten.",
      "Eigelb, Parmesan, Öl und etwas Wasser verführen, mit Salz und Pfeffer würzen und ggf. noch Muskat hinzufügen.",
      "Temperatur der Pfanne stark reduzieren, Spaghetti dazu geben und mit angerührter Soße toppen. Mit Deckel kurz stehen lassen, damit die Soße etwas bindet.",
      "Auf Teller geben und mit weiterem Parmesan und ggf. frischem Basilikum toppen.",
    ]
  },
  {
    title: "Mais-Feta-Salat",
    category: "Beilagen",
    badge: "Veggi",
    image: "images/fehlt.jpeg",
    time: "15 Min",
    portions: "4 Portionen",
    ingredients: [
     "250g Mais",
      "Feta",
      "1/2 rote Zwiebel",
      "1 Zehe Knoblauch",
      "Griechischer Joghurt",
      "Mayo",
      "Koriander",
      "1 Limette",
      "1TL Salz",
      "1TL Pfeffer",
      "1/2TL Chili",
      "1TL Paprikapulver",
       "Öl"
    ],
    steps: [
      "Ziewbel in dünne Würfel schneiden, Koriander fein hacken.",
      "Mais mit Paprikapulver in einer Pfanne in Öl anbraten und im Anschluss mit der geschnittenen Zwiebel, gepresstem Knoblauch, Koriander, Feta, Joghurt und Mayo vermischen.",
      "Mit Salz und Pfeffer abschmecken, nach belieben Chili hinzufügen und Limette darüber pressen.",
    ]
  },
  {
    title: "Eingelegter Mozzarella mit getrockneten Tomaten",
    category: "Beilagen",
    badge: "Veggi",
    image: "images/fehlt.jpg",
    time: "15 Min",
    portions: "5 Portionen",
    ingredients: [
      "250g Mozzarelle Kugeln",
      "20g getrocknete Tomaten",
      "1 Zehe Knoblauch",
      "1TL Oregano",
      "1TL italienische Kräuter",
      "frischer Basilikum",
       "Öl"
    ],
    steps: [
      "Mozarella Kugeln, geschnittene getrocknete Tomaten und fein geschnittenen Knoblauch mit den restlichen Zutaten in ein Gefäß geben und vermischen.",
    ]
  },
  {
    title: "Basilikum Pesto",
    category: "Dips",
    badge: "Veggi",
    image: "images/fehlt.jpeg",
    time: "15 Min",
    portions: "2 Portionen",
    ingredients: [
      "60g frischer Basilikum",
      "60g geriebener Parmesan",
      "2 Zehen Knoblauch",
      "120ml Olivenöl",
      "Salz",
       "1-2TL Zitronensaft",
       "Pinienkerne"
    ],
    steps: [
      "Alle Zutaten mit einem Mixer vermengen.",
    ]
  },
  {
    title: "Creamy Zucchini-Butterbohnen Bowl",
    category: "Hauptgerichte",
    badge: "Veggi",
    image: "images/fehlt.jpg",
    time: "30 Min",
    portions: "4 Portionen",
    ingredients: [
      "2 Zucchini",
      "6 Knoblauchzehen",
      "800g weiße Bohnen",
      "Cashew Nüsse",
      "1 Limette",
      "Salz",
      "Pfeffer",
       "60ml Wasser",
       "Brot",
       "Öl"
    ],
    steps: [
      "Cashews in Wasser einlegen.",
       "Ofen bei 160C Umluft vorheizen. Zucchini in Stücke schneiden und mit 4 abgezogenen Knoblauchzehen, Öl und Salz in eine Ofenform mit Deckel geben und 35-40 Minuten mit Deckel kochen. Im Anschluss weitere 10 Minuten ohne backen, bis die Zucchini leicht braun wird.",
       "Für die Soße: Cashews, Limettensaft, Salz, Pfeffer, 2 Knoblauchzehen und etwa 60-80ml Wasser im Mixer vermengen.",
       "Zucchini aus dem Ofen nehmen, mit einer Gabel zerdrücken, weiße Bohnen inklusive Bohnenwasser und dem Nuss-Mix hinzugeben und servieren.",
       "Brot mit etwas Öl anbraten oder Toasten und mit der Zucchini-Bohnen Bowl servieren.",
    ]
  }
];

/* ============================================================
   Ab hier: Logik – normalerweise nichts mehr zu ändern
   ============================================================ */

const grid        = document.getElementById("recipeGrid");
const catList     = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const emptyState  = document.getElementById("emptyState");
const headerCount = document.getElementById("headerCount");
const footerCount = document.getElementById("footerCount");
const randomBtn   = document.getElementById("randomBtn");
const modal       = document.getElementById("modal");

let activeCategory = "Alle Rezepte";
let searchTerm     = "";
let visibleRecipes = [];

/* Hilfsfunktionen -------------------------------------------------- */

// Umlaute/Groß-Klein egal machen
function norm(str){
  return (str || "")
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .trim();
}

// Suche prüft die Zutatenliste
function matchesSearch(recipe){
  if(!searchTerm) return true;
  const q = norm(searchTerm);
  return recipe.ingredients.some(i => norm(i).includes(q));
}

function matchesCategory(recipe){
  return activeCategory === "Alle Rezepte" || recipe.category === activeCategory;
}

function getFiltered(){
  return RECIPES.filter(r => matchesCategory(r) && matchesSearch(r));
}

/* Sidebar ---------------------------------------------------------- */

function renderCategories(){
  // Zähler berücksichtigen die aktuelle Suche
  const searchPool = RECIPES.filter(matchesSearch);

  catList.innerHTML = CATEGORIES.map(cat => {
    const count = cat === "Alle Rezepte"
      ? searchPool.length
      : searchPool.filter(r => r.category === cat).length;

    const active = cat === activeCategory ? " is-active" : "";
    return `<button type="button" class="filter${active}" data-cat="${cat}">
              ${cat} <span class="filter__count">${count}</span>
            </button>`;
  }).join("");
}

/* Kacheln ---------------------------------------------------------- */

function renderGrid(){
  visibleRecipes = getFiltered();

  grid.innerHTML = visibleRecipes.map((r, i) => `
    <button type="button" class="card" data-index="${i}">
      <span class="card__media" data-placeholder="${r.title}">
        <img src="${r.image}" alt="${r.title}" loading="lazy">
        ${r.badge ? `<span class="card__badge">${r.badge}</span>` : ""}
      </span>
      <span class="card__cat mono">${r.category}</span>
      <h3 class="card__title">${r.title}</h3>
      <p class="card__ing">${r.ingredients.slice(0, 4).join(", ")}</p>
      <span class="card__meta mono">${r.time}</span>
    </button>
  `).join("");

  // Fehlende Bilder → dezenter Platzhalter statt kaputtes Icon
  grid.querySelectorAll(".card__media img").forEach(img => {
    img.addEventListener("error", () => img.parentElement.classList.add("is-placeholder"));
    if(img.complete && img.naturalWidth === 0){
      img.parentElement.classList.add("is-placeholder");
    }
  });

  emptyState.hidden = visibleRecipes.length > 0;
  headerCount.textContent = `Rezepte ${visibleRecipes.length}`;
  footerCount.textContent = `${RECIPES.length} Rezepte insgesamt`;
}

function render(){
  renderCategories();
  renderGrid();
}

/* Detailansicht ---------------------------------------------------- */

function openRecipe(recipe){
  const img = document.getElementById("modalImg");
  img.src = recipe.image;
  img.alt = recipe.title;

  document.getElementById("modalCat").textContent   = recipe.category;
  document.getElementById("modalTitle").textContent = recipe.title;
  document.getElementById("modalMeta").textContent  =
    [recipe.time, recipe.portions].filter(Boolean).join("  ·  ");

  document.getElementById("modalIngredients").innerHTML =
    recipe.ingredients.map(i => `<li>${i}</li>`).join("");

  document.getElementById("modalSteps").innerHTML =
    recipe.steps.map(s => `<li>${s}</li>`).join("");

  modal.hidden = false;
  document.body.classList.add("is-locked");
  modal.querySelector(".modal__dialog").scrollTop = 0;
}

function closeModal(){
  modal.hidden = true;
  document.body.classList.remove("is-locked");
}

/* Events ----------------------------------------------------------- */

catList.addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if(!btn) return;
  activeCategory = btn.dataset.cat;
  render();
});

grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if(!card) return;
  openRecipe(visibleRecipes[Number(card.dataset.index)]);
});

searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  searchClear.hidden = searchTerm.length === 0;
  render();
});

searchClear.addEventListener("click", () => {
  searchTerm = "";
  searchInput.value = "";
  searchClear.hidden = true;
  render();
});

randomBtn.addEventListener("click", () => {
  // Zufall aus der aktuell sichtbaren Auswahl, sonst aus allen Rezepten
  const pool = visibleRecipes.length ? visibleRecipes : RECIPES;
  openRecipe(pool[Math.floor(Math.random() * pool.length)]);
});

modal.addEventListener("click", e => {
  if(e.target.closest("[data-close]")) closeModal();
});

document.addEventListener("keydown", e => {
  if(e.key === "Escape" && !modal.hidden) closeModal();
});

render();

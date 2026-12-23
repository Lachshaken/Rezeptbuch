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
    title: "Fondant-Kartoffeln",
    category: "Beilagen",
    badge: "Veggi",
    image: "images/Kartoffeln.jpeg",
    time: "30 Min",
    portions: "5 Portionen",
    ingredients: [
      "10 große Kartoffeln",
      "100g Butter",
      "300ml (Rinder-)Brühe",
      "5 Zweige Thymian",
      "etwas Öl",
      "Schuss Sojasoße",
      "Schnittlauch",
      "Pfeffer",
      "Salz"
    ],
    steps: [
      "Kartoffeln an zwei gegenüberliegenden Seiten glatt schneiden, restliche Seiten schälen für die besondere Form. Im Anschluss in etwas Öl anbraten, bis sie von beiden Seiten gebäunt sind.",
      "Im Anschluss Butter in die Pfanne geben und darin weiter braten. Thymian hinzugeben und mit der Brühe aufgießen. Mit einem Schuss Sojasoße verfeinern und mit Deckel weiter köcheln lassen, bis die Kartoffeln weich sind.",
      "Nach der Garzeit anrichten und mit geschnittenem Schnittlauch garnieren. Die Brühe noch etwas eindicken lassen und zu den Kartoffeln servieren.",
    ]
  },    
   {
    title: "eingelegte Oliven",
    category: "Beilagen",
    badge: "Quick",
    image: "images/eingelegte_Oliven.jpeg",
    time: "10 Min",
    portions: "6 Portionen",
    ingredients: [
      "1 Glas kalamata Oliven",
      "1 Glas grüne Oliven",
      "Zitronensaft",
      "frischer Rosmarin",
      "frischer Thymian",
      "1 Knoblauchzehe",
      "50 ml Olivenöl",
      "Chiliflocken",
      "Pfeffer",
      "Salz"
    ],
    steps: [
      "Oliven mit dem Öl in ein gefäß geben und alle anderen Zutaten hinzufügen.",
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

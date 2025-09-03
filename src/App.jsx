import { useState } from "react";

const categorieen = {
  Dieren: [
    "kat", "hond", "leeuw", "olifant", "vis", "konijn", "muis", "vogel", "paard", "slang",
    "giraf", "beer", "dolfijn", "schildpad", "eend", "kip", "haan", "schaap", "koe", "varken",
    "ezel", "aap", "zebra", "krokodil", "haai", "inktvis", "krab", "walvis", "uil", "adelaar",
    "pinguïn", "egel", "vos", "wolf", "kangoeroe", "nijlpaard", "rat", "hert", "papegaai", "zwaan",
    "mier", "bij", "spin", "vlinder", "duif", "parkiet", "mol", "dromedaris", "vleermuis", "panter"
  ],
  Eten: [
    "pizza", "appel", "peer", "banaan", "watermeloen", "druiven", "aardbei", "kers", "citroen", "sinaasappel",
    "ijs", "taart", "koekje", "brood", "kaas", "boterham", "pannenkoek", "frieten", "hamburger", "hotdog",
    "spaghetti", "soep", "rijst", "komkommer", "tomaat", "wortel", "paprika", "broccoli", "bloemkool", "aardappel",
    "ei", "kip", "vis", "worst", "sushi", "pannenkoek", "chocolade", "lolly", "drop", "kauwgom",
    "milkshake", "koffie", "thee", "cola", "fanta", "sap", "yoghurt", "muffin", "croissant", "pistache"
  ],
  Plaatsen: [
    "strand", "bos", "berg", "rivier", "meer", "stad", "dorp", "school", "museum", "kerk",
    "bibliotheek", "treinstation", "vliegveld", "haven", "park", "speeltuin", "boerderij", "winkel", "supermarkt", "restaurant",
    "café", "ziekenhuis", "huis", "flat", "tuin", "markt", "bakkerij", "slagerij", "zwembad", "sporthal",
    "kasteel", "toren", "brug", "weg", "straat", "plein", "bioscoop", "theater", "pretpark", "dierentuin",
    "circus", "kerkplein", "fabriek", "bibliotheekplein", "brandweerkazerne", "politiebureau", "postkantoor", "hotel", "strandtent", "ijsbaan"
  ],
  Objecten: [
    "fiets", "auto", "bus", "trein", "vliegtuig", "boot", "stoel", "tafel", "bed", "lamp",
    "telefoon", "computer", "televisie", "boek", "pen", "potlood", "gum", "borstel", "bal", "paraplu",
    "horloge", "bril", "schoenen", "broek", "jas", "hoed", "tas", "rugzak", "vork", "mes",
    "lepel", "bord", "beker", "fluit", "gitaar", "viool", "trommel", "camera", "radio", "zeep",
    "tandborstel", "handdoek", "emmer", "schep", "sleutel", "kussen", "deken", "trap", "raam", "deur"
  ]
};

export default function App() {
  const [stap, setStap] = useState("setup");
  const [spelers, setSpelers] = useState(0);
  const [huidige, setHuidige] = useState(0);
  const [fakerIndex, setFakerIndex] = useState(null);
  const [woord, setWoord] = useState("");
  const [categorie, setCategorie] = useState("");
  const [zichtbaar, setZichtbaar] = useState(false);

  const startSpel = () => {
    const catKeys = Object.keys(categorieen);
    const gekozenCat = catKeys[Math.floor(Math.random() * catKeys.length)];
    const gekozenWoord = categorieen[gekozenCat][
      Math.floor(Math.random() * categorieen[gekozenCat].length)
    ];
    setCategorie(gekozenCat);
    setWoord(gekozenWoord);
    setFakerIndex(Math.floor(Math.random() * spelers));
    setHuidige(0);
    setStap("show");
  };

  const volgendeSpeler = () => {
    setZichtbaar(false);
    if (huidige + 1 < spelers) {
      setHuidige(huidige + 1);
    } else {
      setStap("done");
    }
  };

  return (
    <div style={{minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f3f4f6"}}>
      <div style={{background: "white", padding: "2rem", borderRadius: "1rem", maxWidth: "400px", width: "100%", textAlign: "center"}}>
        <h1 style={{fontSize: "1.5rem", fontWeight: "bold"}}>Fake Artist NL</h1>

        {stap === "setup" && (
          <div style={{marginTop: "1rem"}}>
            <p>Hoeveel spelers doen mee?</p>
            <input
              type="number"
              min="3"
              value={spelers}
              onChange={(e) => setSpelers(Number(e.target.value))}
              style={{border: "1px solid #ccc", borderRadius: "0.5rem", padding: "0.5rem", textAlign: "center", marginTop: "0.5rem"}}
            />
            <br />
            <button onClick={startSpel} disabled={spelers < 3} style={{marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: "0.5rem", background: "#3b82f6", color: "white", border: "none"}}>Start spel</button>
          </div>
        )}

        {stap === "show" && (
          <div style={{marginTop: "1rem"}}>
            <p style={{fontWeight: "600"}}>Speler {huidige + 1}</p>
            {zichtbaar ? (
              huidige === fakerIndex ? (
                <div>
                  <p style={{color: "gray"}}>Categorie: {categorie}</p>
                  <p style={{fontSize: "1.5rem", fontWeight: "bold", color: "red"}}>FAKER</p>
                </div>
              ) : (
                <div>
                  <p style={{color: "gray"}}>Categorie: {categorie}</p>
                  <p style={{fontSize: "1.5rem", fontWeight: "bold"}}>{woord}</p>
                </div>
              )
            ) : (
              <p style={{color: "gray"}}>Klik om jouw rol te zien</p>
            )}

            {!zichtbaar ? (
              <button onClick={() => setZichtbaar(true)} style={{marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: "0.5rem", background: "#10b981", color: "white", border: "none"}}>Toon</button>
            ) : (
              <button onClick={volgendeSpeler} style={{marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: "0.5rem", background: "#3b82f6", color: "white", border: "none"}}>
                {huidige + 1 === spelers ? "Klaar" : "Volgende speler"}
              </button>
            )}
          </div>
        )}

        {stap === "done" && (
          <div style={{marginTop: "1rem"}}>
            <p>Alle spelers hebben hun rol gezien.</p>
            <button onClick={() => setStap("setup")} style={{marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: "0.5rem", background: "#3b82f6", color: "white", border: "none"}}>Nieuw spel</button>
          </div>
        )}
      </div>
    </div>
  );
}

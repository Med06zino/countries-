import { useState } from "react";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import Loader from "../components/Loader";

function Home() {
    const { countries, loading } = useCountries();
    const [search, setSearch] = useState("");
    const suggestions =
    search.length > 0
    ? countries
        .filter(c =>
          c.name.common
            .toLowerCase()
            .startsWith(search.toLowerCase())
        )
        .slice(0, 6)
    : [];
    const [region, setRegion] = useState("");
    const [showFavorites, setShowFavorites] = useState(false);
    const [sortOrder, setSortOrder] = useState("az");

    if (loading) return <Loader />;
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const filtered = [...countries]
        .filter(country => {
            const matchSearch = country.name.common
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchRegion =
                region === "" || country.region === region;

            const matchFavorite =
                !showFavorites || favorites.includes(country.cca3);

            return matchSearch && matchRegion && matchFavorite;
        })
        .sort((a, b) =>
            sortOrder === "az"
                ? a.name.common.localeCompare(b.name.common)
                : b.name.common.localeCompare(a.name.common)
        );


    return (
        <>
            <div className="filters" >
                {/* <input
                    type="text"
                    placeholder="Chercher un pays..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                /> */}
                
                <input
                    type="text"
                    placeholder="Chercher un pays..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    autoComplete="off"
                />

                {/* Afficher Suggestions */}
                {suggestions.length > 0 && (
                    <ul className="suggestions">
                    {suggestions.map(country => (
                        <li
                        key={country.cca3}
                        onClick={() => setSearch(country.name.common)}
                        >
                        <img src={country.flags.png} alt="" />
                        <span>{country.name.common}</span>
                        </li>
                    ))}
                    </ul>
                )}

                <select value={region} onChange={e => setRegion(e.target.value)}>
                    <option value="">Filtrer par Continent</option>
                    <option>Africa</option>
                    <option>Americas</option>
                    <option>Asia</option>
                    <option>Europe</option>
                    <option>Oceania</option>
                </select>
                <button
                    className={`fav-btn ${showFavorites ? "active" : ""}`}
                    onClick={() => setShowFavorites(!showFavorites)}
                >
                    <span>{showFavorites ? "Masquer les favoris" : "Voir les favoris"}</span>
                </button>
                {/* <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                    <option value="az">A ⭆ Z</option>
                    <option value="za">Z ⭆ A</option>
                </select> */}
            </div>

            <div className="grid fade-in">
                {filtered.map(country => (
                    <CountryCard key={country.cca3} country={country} />
                ))}
            </div>
        </>
    );
}
export default Home;



    // const filtered = [...countries]
    //     .filter(c =>
    //         c.name.common.toLowerCase().includes(search.toLowerCase()) &&
    //         (region === "" || c.region === region)
    //     )
    //     .sort((a, b) =>
    //         sortOrder === "az"
    //         ? a.name.common.localeCompare(b.name.common)
    //         : b.name.common.localeCompare(a.name.common)
    //     );
// import { useState } from "react";
// import useCountries from "../hooks/useCountries";
// import CountryCard from "../components/CountryCard";
// import Loader from "../components/Loader";

// function Home() {
//   const { countries, loading } = useCountries();
//   const [search, setSearch] = useState("");
//   const [region, setRegion] = useState("");

//   if (loading) return <Loader />;

//   // filtre de  A ⭆ Z et Z ⭆ A 
//   const filtered = [...countries]
//     .filter(c =>
//       c.name.common.toLowerCase().includes(search.toLowerCase()) &&
//       (region === "" || c.region === region)
//     )
//     .sort((a, b) => a.name.common.localeCompare(b.name.common));

//   return (
//     <>
//       <div className="filters">
//         {/* Recherche par nom */}
//         <input
//           type="text"
//           placeholder="Chercher un pays..."
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//         />

//         {/* Filtrer par continent */}
//         <select value={region} onChange={e => setRegion(e.target.value)}>
//           <option value="">Filtrer par Continent</option>
//           <option>Africa</option>
//           <option>Americas</option>
//           <option>Asia</option>
//           <option>Europe</option>
//           <option>Oceania</option>
//         </select>

//         {/* Filtre A-Z masqué */}
//         {/* <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
//           <option value="az">A ⭆ Z</option>
//           <option value="za">Z ⭆ A</option>
//         </select> */}
//       </div>

//       <div className="grid fade-in">
//         {filtered.map(country => (
//           <CountryCard key={country.cca3} country={country} />
//         ))}
//       </div>
//     </>
//   );
// }

// export default Home;




//             ┌───────────────┐
//             │  countries[]  │  ← Tableau original de tous les pays
//             └───────┬───────┘
//                     │
//                     ▼
//        ┌───────────────────────────┐
//        │ [...countries]            │
//        │ Copie du tableau original │
//        └─────────┬─────────────────┘
//                  │
//                  ▼
//        ┌──────────────────────────────────────────┐
//        │ .filter()                                  │
//        │ - Nom contient la recherche (search)      │
//        │ - Région correspond à region sélectionné  │
//        └─────────┬───────────────────────────────┘
//                  │
//                  ▼
//        ┌──────────────────────────────────────────┐
//        │ .sort()                                    │
//        │ - sortOrder === "az" → A → Z              │
//        │ - sortOrder === "za" → Z → A              │
//        └─────────┬───────────────────────────────┘
//                  │
//                  ▼
//        ┌───────────────────────────┐
//        │ filtered[]                │  ← Résultat final filtré et trié
//        └───────────────────────────┘
//                  │
//                  ▼
//            Affichage dans JSX
//   {filtered.map(country => <CountryCard ... />)}

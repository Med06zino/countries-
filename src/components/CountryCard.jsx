import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
// import { UisHeart } from "@iconscout/react-unicons";



export default function CountryCard({ country }) {
  const [isFavorite, setIsFavorite] = useState(false);

  //  Vérifie si le pays est déjà en favori
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favorites.includes(country.cca3));
  }, [country.cca3]);

  //  Ajouter / retirer des favoris
  const toggleFavorite = (e) => {
    e.preventDefault(); // empêche NavLink
    e.stopPropagation();

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(country.cca3)) {
      favorites = favorites.filter(code => code !== country.cca3);
      setIsFavorite(false);
    } else {
      favorites.push(country.cca3);
      setIsFavorite(true);
    }

      localStorage.setItem("favorites", JSON.stringify(favorites));
    };
    return (
      <NavLink to={`/country/${country.cca3}`} className="card fade-in">
      
        {/*  BOUTON FAVORI */}
        <button
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          onClick={toggleFavorite}
          aria-label="Ajouter aux favoris"
        >
          {isFavorite ? "♥" : "♡"}
          {/* <UisHeart size="20" /> */}
          {/* {{isFavorite ?  <UisHeart size="20" /> : <UisHeart size="20" />}} */}
        </button>

        <img src={country.flags.png} alt={country.name.common} />

        <div className="card-body">
          <h3>{country.name.common}</h3>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Capital:</strong> {country.capital?.[0]}</p>
        </div>
      </NavLink>
    );
}

// import { NavLink } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function CountryCard({ country }) {
//   const [isFavorite, setIsFavorite] = useState(false);

//   // 🔄 Vérifie si le pays est déjà en favori
//   useEffect(() => {
//     const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
//     setIsFavorite(favorites.includes(country.cca3));
//   }, [country.cca3]);

//   // ⭐ Ajouter / retirer des favoris
//   const toggleFavorite = (e) => {
//     e.preventDefault(); // empêche NavLink
//     e.stopPropagation();

//     let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

//     if (favorites.includes(country.cca3)) {
//       favorites = favorites.filter(code => code !== country.cca3);
//       setIsFavorite(false);
//     } else {
//       favorites.push(country.cca3);
//       setIsFavorite(true);
//     }

//     localStorage.setItem("favorites", JSON.stringify(favorites));
//   };

//   return (
//     <NavLink to={`/country/${country.cca3}`} className="card fade-in">
      
//       {/* ⭐ BOUTON FAVORI */}
//       <button
//         className={`fav-btn ${isFavorite ? "active" : ""}`}
//         onClick={toggleFavorite}
//         aria-label="Ajouter aux favoris"
//       >
//         {isFavorite ? "⭐" : "☆"}
//       </button>

//       <img src={country.flags.png} alt={country.name.common} />

//       <div className="card-body">
//         <h3>{country.name.common}</h3>
//         <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
//         <p><strong>Region:</strong> {country.region}</p>
//         <p><strong>Capital:</strong> {country.capital?.[0]}</p>
//       </div>
//     </NavLink>
//   );
// }
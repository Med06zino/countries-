export const fetchCountries = async () => {
    const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3"
    );
    return res.json();
};

export const fetchCountryByCode = async (code) => {
    const res = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}`
    );
    return res.json();
};

export const fetchBorderCountries = async (codes) => {
    if (!codes || codes.length === 0) return [];
  
    const res = await fetch(
        `https://restcountries.com/v3.1/alpha?codes=${codes.join(",")}`
    );
    return res.json();
};

// const BASE_URL = "https://restcountries.com/v3.1";


// //  Récupérer tous les pays
// // Afghanistan sera placé en premier

// export const fetchCountries = async () => {
//     const res = await fetch(
//         `${BASE_URL}/all?fields=name,flags,population,region,capital,cca3`
//     );

//     if (!res.ok) {
//         throw new Error("Erreur lors du chargement des pays");
//     }

//     const data = await res.json();

//     //  Afghanistan en premier
//     const sorted = data.sort((a, b) => {
//         if (a.name.common === "Afghanistan") return -1;
//         if (b.name.common === "Afghanistan") return 1;
//         return a.name.common.localeCompare(b.name.common);
//     });

//     return sorted;
// };


// //  Détails d’un pays par code (cca3)

// export const fetchCountryByCode = async (code) => {
//     const res = await fetch(`${BASE_URL}/alpha/${code}`);

//     if (!res.ok) {
//         throw new Error("Pays introuvable");
//     }

//     const data = await res.json();
//     return data[0]; // retour direct de l’objet
// };


// //  Pays frontaliers

// export const fetchBorderCountries = async (codes = []) => {
//     if (!codes.length) return [];

//     const res = await fetch(
//         `${BASE_URL}/alpha?codes=${codes.join(",")}&fields=name,cca3`
//     );

//     if (!res.ok) {
//         throw new Error("Erreur lors du chargement des frontières");
//     }

//     return res.json();
// };
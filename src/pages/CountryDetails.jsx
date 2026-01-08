import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
// import { UilArrowLeft } from "@iconscout/react-unicons";
import { fetchCountryByCode, fetchBorderCountries, } from "../api/countriesApi";
import Loader from "../components/Loader";

export default function CountryDetails() {
    const { code } = useParams();
    const navigate = useNavigate();

    const [country, setCountry] = useState(null);
    const [borders, setBorders] = useState([]);

    useEffect(() => {
        fetchCountryByCode(code).then((data) => {
        const countryData = data[0];
        setCountry(countryData);

        if (countryData.borders) {
            fetchBorderCountries(countryData.borders).then(setBorders);
        } else {
            setBorders([]);
        }
        });
    }, [code]);

    if (!country) return <Loader />;

    const [lat, lng] = country.latlng;

    return (
        <div className="details-page fade-in">
            <button className="retour-btn" onClick={() => navigate(-1)}>
                {/* <UilArrowLeft size="20" /> */}
                ⭅ Back
            </button>

            <div className="details">
                <img src={country.flags.png} alt={country.name.common} />

                <div>
                    <h2>{country.name.common}</h2>
                    <p>
                        <strong>Population:</strong>{" "}
                        {country.population.toLocaleString()}
                    </p>
                    <p>
                        <strong>Region:</strong> {country.region}
                    </p>
                    <p>
                        <strong>Capital:</strong> {country.capital?.[0]}
                    </p>

                    {/*Map*/}
                    <a
                        href={`https://www.google.com/maps?q=${lat},${lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="map-btn"
                    >
                        MAP
                    </a>

                    {/*Pays frontaliers*/}
                    <div className="borders">
                        <h4>Pays frontaliers:</h4>

                        {borders.length === 0 ? (
                            <p>Pays Sans Frontiéres</p>
                            ) : (
                                <div className="border-list">
                                    {borders.map((border) => (
                                    <button
                                        key={border.cca3}
                                        onClick={() => navigate(`/country/${border.cca3}`)}
                                        >
                                        {border.name.common}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
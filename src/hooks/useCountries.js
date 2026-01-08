import { useEffect, useState } from "react";
import { fetchCountries } from "../api/countriesApi";

export default function useCountries() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCountries()
        .then(data =>
            setCountries(data)
        )
        .finally(() => 
            setLoading(false)
        );
    }, []);

    return { 
        countries, 
        loading 
    };
}
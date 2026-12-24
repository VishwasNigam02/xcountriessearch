import { useEffect, useState } from "react";
import CountryCard from "./components/CountryCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

const API_URL =
  "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(API_URL);
        // fetch only rejects on network failures, so check the HTTP status too
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setCountries(await response.json());
      } catch (error) {
        console.error("Error fetching countries: ", error);
      }
    };

    fetchCountries();
  }, []);

  const query = searchText.trim().toLowerCase();
  const matchingCountries = countries.filter((country) =>
    country.common.toLowerCase().includes(query)
  );

  return (
    <>
      <SearchBar value={searchText} onChange={setSearchText} />
      <main className="countries">
        {matchingCountries.map((country) => (
          <CountryCard
            key={country.common}
            name={country.common}
            flag={country.png}
          />
        ))}
      </main>
    </>
  );
}

export default App;

import React, { useState } from "react";
import axios from "axios";
import "./CountrySearch.css";

const CountrySearch = () => {
  const [countryName, setCountryName] = useState("");
  const [countryData, setCountryData] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      const res = await axios.get(
        `https://restcountries.com/v3.1/name/${countryName}`
      );
      setCountryData(res.data[0]);
      setError("");
    } catch (err) {
      setCountryData(null);
      setError("Country not found.");
    }
  };

  return (
    <div className="search-container">
      <h1>🌍 Country Info Finder</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter country name..."
          value={countryName}
          onChange={(e) => setCountryName(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {countryData && (
        <div className="country-info">
          <img src={countryData.flags.png} alt="flag" />
          <h2>{countryData.name.common}</h2>
          <p><strong>Capital:</strong> {countryData.capital?.[0]}</p>
          <p><strong>Region:</strong> {countryData.region}</p>
          <p><strong>Population:</strong> {countryData.population.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default CountrySearch;

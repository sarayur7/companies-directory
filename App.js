import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const result = companies.filter(
      (c) =>
        c.name.toLowerCase().includes(value) &&
        (location ? c.location === location : true)
    );
    setFiltered(result);
  };

  const handleLocation = (e) => {
    const value = e.target.value;
    setLocation(value);
    const result = companies.filter(
      (c) =>
        (value ? c.location === value : true) &&
        c.name.toLowerCase().includes(search)
    );
    setFiltered(result);
  };

  return (
    <div className="container">
      <h1>Companies Directory</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={handleSearch}
        />
        <select value={location} onChange={handleLocation}>
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
        </select>
      </div>

      <div className="company-list">
        {filtered.length > 0 ? (
          filtered.map((c, index) => (
            <div key={index} className="company-card">
              <h2>{c.name}</h2>
              <p>{c.location}</p>
              <a href={c.website} target="_blank" rel="noreferrer">
                Visit Website
              </a>
            </div>
          ))
        ) : (
          <p className="no-results">No companies found.</p>
        )}
      </div>
    </div>
  );
}

export default App;

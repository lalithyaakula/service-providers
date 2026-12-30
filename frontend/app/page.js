"use client";

import { useEffect, useState } from "react";
import Filters from "../components/Filters";
import ProviderCard from "../components/ProviderCard";

const API = "http://localhost:4000/api";

export default function Home() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [status, setStatus] = useState("loading");

  // Load the dropdown options once.
  useEffect(() => {
    fetch(`${API}/categories`)
      .then((res) => res.json())
      .then(setCategories)
      .catch(() => setStatus("error"));
  }, []);

  // Reload providers when the search text or category changes.
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ q, category });
    setStatus("loading");

    fetch(`${API}/providers?${params}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((json) => {
        setProviders(json.data);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    // Cancel the old request so a slow reply cannot overwrite a newer one.
    return () => controller.abort();
  }, [q, category]);

  function clearFilters() {
    setQ("");
    setCategory("");
  }

  return (
    <>
      <header className="hero">
        <h1>Service Providers</h1>
        <p>Find trusted local help for your home</p>
      </header>

      <main>
        <Filters
          q={q}
          category={category}
          categories={categories}
          onSearch={setQ}
          onCategory={setCategory}
          onClear={clearFilters}
        />

        {status === "loading" && <p className="message">Loading...</p>}
        {status === "error" && (
          <p className="message">Could not reach the API. Is it running?</p>
        )}
        {status === "ready" && providers.length === 0 && (
          <p className="message">No providers found.</p>
        )}
        {status === "ready" && providers.length > 0 && (
          <p className="count">
            Showing {providers.length} provider{providers.length > 1 ? "s" : ""}
          </p>
        )}

        {status !== "error" && (
          <div className="grid">
            {providers.map((p) => (
              <ProviderCard key={p.id} provider={p} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

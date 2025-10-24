import React from "react";
import { NextPage, GetServerSideProps } from "next";

type Character = {
  id: string;
  name: string;
  image: string;
  species: string;
  status: string;
};

type Props = {
  characters: Character[];
  error?: string;
};

const TestPage: NextPage<Props> = ({ characters, error }) => {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>Rick & Morty — Characters (page 1)</h1>
      {error ? (
        <p style={{ color: "crimson" }}>Error fetching data: {error}</p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          }}
        >
          {characters.map((c) => (
            <li
              key={c.id}
              style={{
                border: "1px solid #eaeaea",
                borderRadius: 8,
                padding: 12,
                display: "flex",
                gap: 12,
                alignItems: "center",
              }}
            >
              <img
                src={c.image}
                alt={c.name}
                width={80}
                height={80}
                style={{ borderRadius: 8, objectFit: "cover" }}
              />
              <div>
                <strong>{c.name}</strong>
                <div style={{ fontSize: 12, color: "#555" }}>
                  {c.species} — {c.status}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const query = `
        query {
            characters(page: 1) {
                results {
                    id
                    name
                    image
                    species
                    status
                }
            }
        }
    `;

  try {
    const res = await fetch("https://rickandmortyapi.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const characters: Character[] = json?.data?.characters?.results ?? [];

    return { props: { characters } };
  } catch (err: any) {
    return {
      props: { characters: [], error: err?.message ?? "Unknown error" },
    };
  }
};

export default TestPage;

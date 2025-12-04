import { useEffect, useState } from "react";
import { fetchItems } from "../services/api";
import ItemCard from "../components/ItemCard";
import type { Item } from "../types/item";
import { Link } from "react-router-dom";

export default function ListPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        Biens immobiliers 🏡
      </h1>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <Link to="/create">
          <button
            style={{
              marginBottom: 30,
              padding: "10px 18px",
              fontSize: 15,
              borderRadius: 6,
              cursor: "pointer",
              border: "1px solid #ccc",
              backgroundColor: "#f8f8f8",
            }}
          >
            + Créer un bien
          </button>
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          width: "100%",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {items.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucun bien pour le moment.</p>
        ) : (
          items.map((item) => <ItemCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}

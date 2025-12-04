import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchItem, deleteItem } from "../services/api";
import type { Item } from "../types/item";

const defaultImages: Record<string, string> = {
  Paris: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1080",
  Lyon: "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?q=80&w=1080",
  Lille: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1080",
};

const fallbackImage =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1080";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<Item | null>(null);

  useEffect(() => {
    if (id) fetchItem(id).then(setItem);
  }, [id]);

  if (!item) return <p>Chargement...</p>;

  const img = defaultImages[item.city] || fallbackImage;

  return (
    <div
      style={{
        padding: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <img
        src={img}
        style={{
          width: "100%",
          maxWidth: 800,
          height: 350,
          objectFit: "cover",
          borderRadius: 12,
          marginBottom: 25,
          boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 600,
          background: "white",
          padding: 25,
          borderRadius: 10,
          border: "1px solid #eee",
          boxShadow: "0 1px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h1>{item.title}</h1>
        <p>🏙️ Ville : <strong>{item.city}</strong></p>
        <p>💶 Prix : <strong>{item.price.toLocaleString()} €</strong></p>
        <p>📐 Surface : <strong>{item.surface} m²</strong></p>

        <div style={{ marginTop: 20 }}>
          <Link to={`/items/${item.id}/edit`}>
            <button style={{ marginRight: 12 }}>Modifier</button>
          </Link>

          <button
            onClick={async () => {
              await deleteItem(item.id);
              navigate("/");
            }}
            style={{
              backgroundColor: "#ff4d4d",
              color: "white",
              borderRadius: 6,
              padding: "8px 12px",
              border: "none",
            }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

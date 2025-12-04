import { Link } from "react-router-dom";
import type { Item } from "../types/item";

// Dictionnaire d'images par ville
const defaultImages: Record<string, string> = {
  Paris: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1080",
  Lyon: "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?q=80&w=1080",
  Lille: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1080",
};

// Image par défaut (fallback)
const fallbackImage =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1080";

export default function ItemCard({ item }: { item: Item }) {
  // Choix automatique de l’image
  const img = defaultImages[item.city] || fallbackImage;

  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: 10,
        padding: 16,
        marginBottom: 20,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        maxWidth: 600,
      }}
    >
      {/* Image du bien */}
      <img
        src={img}
        alt={item.title}
        style={{
          width: "100%",
          height: 200,
          objectFit: "cover",
          borderRadius: 10,
          marginBottom: 12,
        }}
      />

      {/* Titre */}
      <h3 style={{ marginBottom: 8 }}>{item.title}</h3>

      {/* Infos */}
      <p>🏙️ Ville : <strong>{item.city}</strong></p>
      <p>💶 Prix : <strong>{item.price.toLocaleString()} €</strong></p>
      <p>📐 Surface : <strong>{item.surface} m²</strong></p>

      {/* Boutons */}
      <div style={{ marginTop: 12 }}>
        <Link to={`/items/${item.id}`}>
          <button style={{ marginRight: 10 }}>Voir</button>
        </Link>

        <Link to={`/items/${item.id}/edit`}>
          <button>Modifier</button>
        </Link>
      </div>
    </div>
  );
}

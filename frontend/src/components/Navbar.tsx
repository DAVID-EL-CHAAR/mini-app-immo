import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        padding: "15px 25px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo / Titre */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <h2 style={{ margin: 0, color: "#333" }}>🏡 ImmoApp</h2>
      </Link>

      {/* Bouton créer un bien */}
      <Link to="/create">
        <button
          style={{
            padding: "8px 14px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            cursor: "pointer",
            backgroundColor: "#f5f5f5",
          }}
        >
          + Ajouter un bien
        </button>
      </Link>
    </nav>
  );
}

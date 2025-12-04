import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchItem, updateItem } from "../services/api";
import type { Item } from "../types/item";

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    city: "",
    price: "",
    surface: "",
  });

  useEffect(() => {
    if (id) {
      fetchItem(id).then((item: Item) => {
        setForm({
          title: item.title,
          city: item.city,
          price: String(item.price),
          surface: String(item.surface),
        });
      });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) return;

    await updateItem(id, {
      title: form.title,
      city: form.city,
      price: Number(form.price),
      surface: Number(form.surface),
    });

    navigate(`/items/${id}`);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const labelStyle = {
    fontWeight: "bold",
    marginBottom: "5px",
    display: "block",
  };

  const formContainer = {
    width: "100%",
    maxWidth: "500px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  };

  return (
    <div
      style={{
        padding: 30,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div style={formContainer}>
        <h1 style={{ marginBottom: 20 }}>Modifier un bien</h1>

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Titre</label>
          <input
            name="title"
            style={inputStyle}
            value={form.title}
            onChange={handleChange}
            required
          />

          <label style={labelStyle}>Ville</label>
          <input
            name="city"
            style={inputStyle}
            value={form.city}
            onChange={handleChange}
            required
          />

          <label style={labelStyle}>Prix (€)</label>
          <input
            name="price"
            type="number"
            style={inputStyle}
            value={form.price}
            onChange={handleChange}
            required
          />

          <label style={labelStyle}>Surface (m²)</label>
          <input
            name="surface"
            type="number"
            style={inputStyle}
            value={form.surface}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "#3B82F6",
              color: "white",
              fontWeight: "bold",
            }}
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}

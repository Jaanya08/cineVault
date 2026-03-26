import { useState } from "react";
import { GENRES } from "../data";

const AddEditModal = ({ existing, onSave, onClose }) => {
  const [form, setForm] = useState(
    existing || { title: "", year: new Date().getFullYear(), genre: "Action", rating: 7.5, director: "", description: "", image: "" }
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.title.trim() || !form.director.trim()) return alert("Title and Director are required.");
    onSave({ ...form, rating: parseFloat(form.rating), year: parseInt(form.year) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{existing ? "✏️ Edit Movie" : "➕ Add Movie"}</h3>
        <div className="form-grid">
          <div className="field span2">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Movie title…" />
          </div>
          <div className="field">
            <label>Director</label>
            <input name="director" value={form.director} onChange={handleChange} placeholder="Director name…" />
          </div>
          <div className="field">
            <label>Year</label>
            <input name="year" type="number" value={form.year} onChange={handleChange} min="1900" max="2030" />
          </div>
          <div className="field">
            <label>Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange}>
              {GENRES.filter(g => g !== "All").map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Rating (1–10)</label>
            <input name="rating" type="number" step="0.1" min="1" max="10" value={form.rating} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Image URL</label>
            <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
          </div>
          <div className="field span2">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Brief plot description…" />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-gold" onClick={handleSubmit}>
            {existing ? "Save Changes" : "Add Movie"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditModal;

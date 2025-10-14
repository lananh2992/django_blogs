import React, { useState } from "react";

function EditArticle({ article, onCancel, onUpdated }) {
  const [titre, setTitre] = useState(article.titre);
  const [contenu, setContenu] = useState(article.contenu);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch(`http://localhost:8000/api/articles/${article.id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titre, contenu }),
    })
      .then((res) => res.json())
      .then(() => {
        onUpdated();
        onCancel();
      })
      .finally(() => setLoading(false));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Titre</label>
        <input
          type="text"
          className="form-control"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Contenu</label>
        <textarea
          className="form-control"
          rows="4"
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
        ></textarea>
      </div>

      <button className="btn btn-success btn-sm me-2" type="submit">
        {loading ? "Mise à jour..." : "💾 Enregistrer"}
      </button>
      <button className="btn btn-secondary btn-sm" onClick={onCancel}>
        Annuler
      </button>
    </form>
  );
}

export default EditArticle;
import React, { useState } from "react";

function CreateArticle({ onArticleCreated }) {
  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    fetch("http://localhost:8000/api/articles/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ titre, contenu }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors de la création");
        return res.json();
      })
      .then((data) => {
        setMessage("✅ Article publié !");
        setTitre("");
        setContenu("");
        onArticleCreated(); // rafraîchir la liste
      })
      .catch((err) => {
        setMessage("❌ Une erreur est survenue");
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h4 className="mb-3">✍️ Créer un nouvel article</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Titre</label>
            <input
              type="text"
              className="form-control"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              required
              placeholder="Titre de l’article"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contenu</label>
            <textarea
              className="form-control"
              rows="5"
              value={contenu}
              onChange={(e) => setContenu(e.target.value)}
              required
              placeholder="Contenu de l’article"
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Publication..." : "Publier l’article"}
          </button>

          {message && (
            <p className="mt-3 text-center fw-bold">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default CreateArticle;

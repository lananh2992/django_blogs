import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import CreateArticle from "./CreateArticle";
import EditArticle from "./EditArticle";

function App() {
  const [articles, setArticles] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // 🔍 champ de recherche

  // 🔁 Charger les articles depuis l’API
  const loadArticles = () => {
    fetch("http://localhost:8000/api/articles/")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Erreur:", err));
  };

  useEffect(() => {
    loadArticles();
  }, []);

  // 🗑 Supprimer un article
  const handleDelete = (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;

    fetch(`http://localhost:8000/api/articles/${id}/`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setArticles(articles.filter((a) => a.id !== id));
        } else {
          alert("Erreur lors de la suppression");
        }
      })
      .catch((err) => console.error(err));
  };

  // 🔎 Filtrer les articles selon le mot-clé
  const filteredArticles = articles.filter((a) =>
    a.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.contenu.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">📰 Mon Blog Django + React</h1>

      {/* Formulaire de création */}
      <CreateArticle onArticleCreated={loadArticles} />

      {/* Barre de recherche */}
      <div className="input-group mb-4">
        <span className="input-group-text">🔍</span>
        <input
          type="text"
          className="form-control"
          placeholder="Rechercher un article..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Liste filtrée d’articles */}
      {filteredArticles.length > 0 ? (
        filteredArticles.map((a) => (
          <div key={a.id} className="card mb-3 shadow-sm">
            <div className="card-body">
              {editingId === a.id ? (
                <EditArticle
                  article={a}
                  onCancel={() => setEditingId(null)}
                  onUpdated={loadArticles}
                />
              ) : (
                <>
                  <h3>{a.titre}</h3>
                  <p>{a.contenu}</p>
                  <small className="text-muted">
                    Publié le {new Date(a.date_publication).toLocaleString()}
                  </small>

                  <div className="mt-3">
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => setEditingId(a.id)}
                    >
                      ✏️ Modifier
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(a.id)}
                    >
                      🗑 Supprimer
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>Aucun article trouvé.</p>
      )}
    </div>
  );
}

export default App;

from rest_framework.test import APITestCase
from rest_framework import status
from .models import Article

class ArticleAPITest(APITestCase):
    def setUp(self):
        self.article = Article.objects.create(titre="Article API", contenu="Test API")

    def test_get_articles(self):
        response = self.client.get("/api/articles/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreater(len(response.data), 0)
        
    def test_create_article(self):
        data = {"titre": "Nouvel Article", "contenu": "Article créé via test"}
        response = self.client.post("/api/articles/", data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['titre'], "Nouvel Article")
        self.assertEqual(response.data['contenu'], "Article créé via test")
        
    def test_delete_article(self):
        url = f"/api/articles/{self.article.id}/"
        response = self.client.delete(url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        
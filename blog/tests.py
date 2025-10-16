from django.test import TestCase

# Create your tests here.

from .models import Article

class ArticleModelTest(TestCase):
    def setUp(self):
        Article.objects.create(titre="Test CI", contenu="Contenu de test")

    def test_article_contenu(self):
        article = Article.objects.get(titre="Test CI")
        self.assertEqual(article.contenu, "Contenu de test")
        
    def test_article_str(self):
        article = Article.objects.get(titre="Test CI")
        self.assertEqual(str(article), article.titre)
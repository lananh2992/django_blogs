from django.urls import path, include
from . import views
from rest_framework import routers
from .views import ArticleViewSet

router = routers.DefaultRouter()
router.register(r'articles', ArticleViewSet)  # crée les routes /articles/

urlpatterns = [
    path('', views.liste_articles, name='liste_articles'),
    path('nouvel-article/', views.creer_article, name='creer_article'),
    path('article/<int:id>/', views.detail_article, name='detail_article'),
    path('article/<int:id>/', views.detail_article, name='detail_article'),
    path('api/', include(router.urls)),  # ✅ nouvelle route API
]


from django.shortcuts import render, redirect
from django.shortcuts import get_list_or_404
from .forms import ArticleForm
from .models import Article
from rest_framework import viewsets
from .serializers import ArticleSerializer


# Create your views here.

from .models import Article

def liste_articles(request):
    articles = Article.objects.all().order_by('-date_publication')
    return render(request, 'blog/liste_articles.html', {'articles': articles})

def creer_article(request):
    if request.method == 'POST':
        form = ArticleForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('liste_articles')
    else:
        form = ArticleForm()
    return render(request, 'blog/creer_article.html', {'form': form})

def detail_article(request, id):
    article = get_list_or_404(Article, id=id)
    return render(request, 'blog/detail_article.html', {'article': article})

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all()
    serializer_class = ArticleSerializer
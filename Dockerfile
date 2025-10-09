# Utiliser une image Python officielle
FROM python:3.12-slim

# Empêche Python de mettre en cache les fichiers pyc
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Créer un dossier de travail
WORKDIR /app

# Copier les fichiers nécessaires
COPY requirements.txt .

# Installer les dépendances Python
RUN pip install --no-cache-dir -r requirements.txt

# Copier le reste du projet
COPY . .

# Exposer le port de Django
EXPOSE 8000

# Commande par défaut pour lancer le serveur
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
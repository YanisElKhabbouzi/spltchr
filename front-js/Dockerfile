# Étape 1 : build avec Node
FROM node:20 AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Étape 2 : serveur Nginx pour servir les fichiers statiques
FROM nginx:alpine

# Supprimer la config par défaut
RUN rm -rf /usr/share/nginx/html/*

# Copier le build Vite
COPY --from=build /app/dist /usr/share/nginx/html

# Copier un fichier nginx.conf personnalisé si besoin
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
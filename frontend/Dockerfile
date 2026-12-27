# Stage 1 : Nginx - image de production
FROM nginx:alpine

# Utiliser le build Angular déjà généré par Jenkins
COPY dist/frontend/browser /usr/share/nginx/html

# Configuration du reverse proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

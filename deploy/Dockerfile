FROM nginx:alpine

COPY . /usr/share/nginx/html

# Custom nginx config that handles .jsx MIME type
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    gzip on; \
    gzip_types text/css application/javascript application/json; \
    location ~ \.jsx$ { default_type application/javascript; } \
    location ~* \.(css|js|jsx|woff2?|png|jpg|svg)$ { expires 7d; } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

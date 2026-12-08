FROM nginx:alpine
RUN apk add --no-cache openssl
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/40-zugang.sh /docker-entrypoint.d/40-zugang.sh
RUN chmod 755 /docker-entrypoint.d/40-zugang.sh
COPY site/ /usr/share/nginx/html/

FROM nginx:stable-alpine

LABEL org.opencontainers.image.title="mscunha.cc" \
      org.opencontainers.image.description="Landing page estatica de mscunha.cc" \
      org.opencontainers.image.source="https://github.com/m4rkoz1/mscunha-landing-page"

# Remove a pagina padrao do nginx
RUN rm -rf /usr/share/nginx/html/*

# Configuracao do servidor
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Arquivos do site
COPY index.html /usr/share/nginx/html/index.html
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]

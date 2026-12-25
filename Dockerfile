# Jazz UI Kit — static site served by nginx.
# No build step. The demo is plain HTML/CSS/JS files, so Docker only copies the static files into nginx.
# Primary live hosting is Cloudflare Pages (free). This image is for
# local runs and optional self-hosting. No secrets are needed.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY demo /usr/share/nginx/html/demo
COPY src /usr/share/nginx/html/src
COPY assets /usr/share/nginx/html/assets
COPY icons /usr/share/nginx/html/icons
COPY templates /usr/share/nginx/html/templates
COPY locales /usr/share/nginx/html/locales
EXPOSE 8080
USER 101
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

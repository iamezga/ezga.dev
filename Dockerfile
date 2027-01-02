# Build stage
FROM node:22-alpine AS build
WORKDIR /app
# Vite inlines VITE_* vars at build time — passed by Dokku as --build-arg
# via DOKKU_DOCKER_BUILD_OPTS (see dokku config:show ezga)
ARG VITE_GA_MEASUREMENT_ID=""
ARG VITE_CLARITY_PROJECT_ID=""
ENV VITE_GA_MEASUREMENT_ID=$VITE_GA_MEASUREMENT_ID \
    VITE_CLARITY_PROJECT_ID=$VITE_CLARITY_PROJECT_ID
RUN apk add --no-cache chromium
ENV PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --fetch-retries=5 --fetch-retry-mintimeout=15000 --fetch-retry-maxtimeout=120000
COPY . .
RUN npm run build

# Serve stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5000

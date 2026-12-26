# The site and PocketBase in one container. Mount a volume at /app/pocketbase/pb_data.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim AS pocketbase
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl unzip
COPY pocketbase/install.sh /pb/install.sh
RUN /pb/install.sh

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321 PB_HTTP=0.0.0.0:8090 PB_URL=http://127.0.0.1:8090
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY pocketbase ./pocketbase
COPY --from=pocketbase /pb/pocketbase ./pocketbase/pocketbase
COPY docker-start.sh ./
RUN mkdir -p pocketbase/pb_data && chown node:node pocketbase/pb_data
USER node
# 4321 is the site, 8090 the PocketBase dashboard.
EXPOSE 4321 8090
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD node -e "Promise.all(['http://127.0.0.1:8090/api/health','http://127.0.0.1:4321/contact/'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 1}))).catch(()=>process.exit(1))"
CMD ["./docker-start.sh"]

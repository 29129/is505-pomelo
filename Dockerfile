FROM node:24.16.0-bookworm-slim

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY build.mjs index.html LICENSE dashboard.js dashboard.css budget.js store.js timer.html ./
COPY api/ ./api/
COPY server/ ./server/
RUN npm run build

ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000
USER node

CMD ["node", "server/local.mjs"]

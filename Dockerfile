FROM node:24-bookworm-slim AS build
WORKDIR /app

COPY . .
RUN npm ci
RUN npm run build

FROM node:24-bookworm-slim
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0

COPY --from=build --chown=node:node /app/.output ./.output

USER node
CMD ["node", ".output/server/index.mjs"]
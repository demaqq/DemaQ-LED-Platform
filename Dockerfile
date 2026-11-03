FROM oven/bun:1.4.4 AS build

WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
ARG VITE_RECAPTCHA_V3_SITE_KEY
ENV VITE_RECAPTCHA_V3_SITE_KEY=${VITE_RECAPTCHA_V3_SITE_KEY}
RUN bun run build

FROM oven/bun:1.4.4-slim AS runtime

WORKDIR /app
ENV NODE_ENV=production
COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile
COPY server.ts ./
COPY --from=build /app/src/lib/adminAccess.ts ./src/lib/adminAccess.ts
COPY --from=build /app/src/lib/chatbotEngine.ts ./src/lib/chatbotEngine.ts
COPY --from=build /app/dist ./dist
COPY --from=build /app/firebase-applet-config.json ./firebase-applet-config.json

EXPOSE 8080
CMD ["bun", "run", "start"]

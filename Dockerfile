# Stage 1: Build the Vite production assets
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies first for efficient caching
COPY package.json package-lock.json* bun.lock* ./
RUN npm install

# Copy source code and build production bundle
COPY . .
RUN npm run build

# Stage 2: Production runtime image
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV DEFAULT_APP_PORT=3000
ENV PORT=3000

# Copy dependencies and built assets
COPY package.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/firebase-applet-config.json ./
COPY --from=builder /app/src ./src

# Expose DemaQ LED Platform port
EXPOSE 3000

# Start server using tsx
CMD ["npx", "tsx", "server.ts"]

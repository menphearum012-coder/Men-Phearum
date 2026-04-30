# syntax=docker/dockerfile:1

# Stage 1: Build the frontend
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Final image
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/firebase-applet-config.json ./
# In production, we assume tsx is available or we compile server.ts to JS.
# For simplicity in this demo, we'll use tsx to run the server.ts
RUN npm install -g tsx

EXPOSE 3000
ENV NODE_ENV=production

CMD ["tsx", "server.ts"]

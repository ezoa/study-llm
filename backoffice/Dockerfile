# Step 1: Build the app in image 'builder'
FROM node:20 AS builder

RUN npm install -g pnpm

WORKDIR /usr/src/app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

COPY . .

RUN pnpm run build


FROM node:alpine

LABEL version="1.0"

WORKDIR /app
COPY --from=builder /usr/src/app/dist/backoffice/ .


# Expose port
EXPOSE 4000

CMD [ "node", "server/server.mjs"]
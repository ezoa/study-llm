# Base stage
FROM node:20-alpine AS base

RUN npm install -g pnpm

WORKDIR /app

FROM base AS dependencies

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install --frozen-lockfile

# Builder stage
FROM base AS builder

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

RUN pnpm build

# Production stage
FROM node:20-alpine AS runner

# Install pnpm
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy only necessary files from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml

# Install only production dependencies
RUN pnpm install --frozen-lockfile
RUN pnpm rebuild bcrypt


# Expose port
EXPOSE 8080

# Run the application
CMD ["pnpm", "run", "start:prod"]
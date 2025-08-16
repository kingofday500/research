# --- Builder ---
FROM repo.asax.ir/node/node:20-alpine AS builder

# Build-time environment variable
ARG ENV_NAME

WORKDIR /app

# Copy only package.json to cache deps
COPY ./NextJs/package.json ./
COPY ./NextJs/tsconfig.build.json ./tsconfig.json
COPY ./NextJs/scripts ./scripts

# Set private registry and install dependencies
RUN npm config set registry "https://repo.asax.ir/public/npm/" && \
    npm install --verbose

# Copy rest of the project
COPY ./NextJs .
COPY ./NextJs/tsconfig.build.json ./tsconfig.json
# Set environment file based on ENV_NAME
COPY ./NextJs/env/.env.build-${ENV_NAME} ./.env.production

# Build app
RUN npm run build-${ENV_NAME}


# --- Runtime ---
FROM repo.asax.ir/node/node:20-alpine AS runner

# Create non-root user for safety
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

RUN sed -i 's|https://dl-cdn.alpinelinux.org/alpine|https://repo.asax.ir/repository/dl-cdn.alpinelinux.org--alpine|' /etc/apk/repositories && \
    apk update && \
    apk add --no-cache curl

WORKDIR /app/build

# Set NPM registry and clean cache
RUN npm config set registry "https://repo.asax.ir/public/npm/" && \
    npm cache clean --force

# Copy production build artifacts
COPY --from=builder /app/.next/standalone/ ./
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
#COPY --from=builder /app/.next/cache/ ./.next/cache
COPY --from=builder /app/.next/server/ ./.next/server
COPY --from=builder /app/next.config.js ./

# Install only needed runtime packages
RUN npm install --omit=dev --no-save http https express compression geoip-lite

# Create & fix permissions for Next.js cache & ISR paths
RUN mkdir -p /app/build/.next/cache/images && \
    mkdir -p /app/build/.next/server/pages && \
    chmod -R 777 /app/build/.next

ENV TZ=Asia/Tehran
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

EXPOSE 3000

CMD ["node", "server.js"]
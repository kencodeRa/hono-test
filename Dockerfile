FROM oven/bun:1 AS base
WORKDIR /app

# install deps first so they're cached between builds
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

ENV NODE_ENV=production
EXPOSE 3000
CMD ["bun", "src/index.ts"]

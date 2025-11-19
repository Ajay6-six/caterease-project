# Stage 1: Build Next.js app
FROM node:18-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Run Next.js app
FROM node:18-alpine

WORKDIR /app

COPY --from=build /app ./

EXPOSE 3000
CMD ["npm", "start"]

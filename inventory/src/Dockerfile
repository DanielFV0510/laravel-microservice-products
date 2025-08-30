FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production \
    PORT=4000 \
    KAFKA_BROKER=kafka:9092 \
    KAFKA_GROUP=default-group

EXPOSE 4000

CMD ["node", "index.js"]

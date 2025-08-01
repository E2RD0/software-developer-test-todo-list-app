
FROM node:18-alpine
RUN apk add --no-cache netcat-openbsd
COPY wait-for-db.sh /wait-for-db.sh
RUN chmod +x /wait-for-db.sh

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD /wait-for-db.sh "$DB_HOST:$DB_PORT" -- sh -c 'npm run db:migrate && npm start'
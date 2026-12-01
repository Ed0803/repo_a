FROM node:22-alpine

WORKDIR /app

COPY server.js .

ARG APP_VERSION=local
ENV APP_VERSION=${APP_VERSION}

EXPOSE 8080

CMD ["node", "server.js"]
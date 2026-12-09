FROM node:24-alpine
WORKDIR /app
COPY . .
RUN mkdir /data && chown node:node /data
ENV GRE_DB_PATH=/data/progress.db
USER node
EXPOSE 3000
CMD ["node", "server.mjs"]

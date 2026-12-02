# Helper image: PHP 8.2 + Node.js 24 LTS in one container, runs "npm start".
FROM node:24-bookworm-slim AS node

FROM php:8.2-cli-bookworm
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm

WORKDIR /app
EXPOSE 8000
CMD ["npm", "start"]

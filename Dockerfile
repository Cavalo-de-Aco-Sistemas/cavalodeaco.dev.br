# Define aplicação e renomeia o build
FROM node:20-alpine as build

# Defina o diretório de trabalho dentro do container
WORKDIR /code

# Enable Corepack
RUN corepack enable

# Install Yarn using Corepack
RUN corepack prepare yarn@4.5.0 --activate

COPY ./ .
RUN yarn install --frozen-lockfile

RUN ls -la /code

# build vite
RUN yarn build

# Etapa de servir os arquivos estáticos
FROM nginx:1.27.1-alpine-slim

WORKDIR /usr/share/nginx/
# clean local container
RUN rm -rf html
RUN mkdir html

WORKDIR /
# Recupera o compilado anterior para publicar no nginx
COPY --from=build /code/dist /usr/share/nginx/html/prod

# Config
COPY ./nginx/nginx.conf /etc/nginx

# create path
RUN mkdir -p /var/logs/nginx

ENTRYPOINT ["nginx", "-g", "daemon off;"]
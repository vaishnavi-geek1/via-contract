FROM node:18
WORKDIR /mycontractsreactapp
COPY package.json .
# RUN  npm install
RUN rm -rf node_modules
RUN npm install -g npm@10.4.0
RUN npm i next
COPY . .
RUN npm run build
CMD ["npm" ,"start"]

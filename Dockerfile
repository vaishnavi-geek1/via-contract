FROM node:18
WORKDIR /mycontractsreactapp
COPY package.json .
RUN  npm install
# RUN npm install -g npm@10.4.0
COPY . .
RUN npm run build
CMD ["npm" ,"start"]

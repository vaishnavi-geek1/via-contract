FROM node:18
WORKDIR /mycontractsreactapp
COPY package.json .
# RUN  npm install
RUN npm install -g npm@10.4.0
RUN npm install next@14.0.3
COPY . .
RUN npm run build
CMD ["npm" ,"start"]

FROM node:18
WORKDIR /mycontractsreactapp
COPY package.json .
# RUN  npm install
RUN npm install
COPY . .
RUN npm run build
CMD ["npm" ,"start"]

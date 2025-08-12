FROM node:24-alpine3.21
COPY package*.json ./ 
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]
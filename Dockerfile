FROM node:alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install
COPY backend/src ./src 
COPY backend/.env ./
COPY backend/server.js ./
EXPOSE 3000
CMD ["node", "server.js"]

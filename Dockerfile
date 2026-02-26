FROM node:18

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

# Serve build folder with serve
RUN npm install -g serve
CMD ["serve", "-s", "build", "-l", "3000"]
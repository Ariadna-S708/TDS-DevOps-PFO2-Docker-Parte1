FROM node:18

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de Node.js
COPY package*.json ./
RUN npm install

COPY . .

# Exponer el puerto
EXPOSE 3000

# Comando de inicio
CMD ["npm", "start"]
FROM cypress/browsers:22.19.0
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "cypress", "run", "--browser", "chrome"]

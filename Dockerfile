# Use a small official Node.js image
FROM node:22-alpine

# All app files live here inside the container
WORKDIR /usr/src/app

# Copy package files first so Docker can cache the install layer
COPY package*.json ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy the rest of the application source
COPY . .

# The app listens on port 3000
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]

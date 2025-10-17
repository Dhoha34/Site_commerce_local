# Choose base image 
FROM node:lts-alpine

# Change current working directory
WORKDIR /app

#Install needed dependencies
RUN npm install -g @angular/cli

# Define exposed port
EXPOSE 4200

# Serve Angular App
# CMD ng serve --host 0.0.0.0 --port 4200
# CMD ["ng", "serve","--host", "0.0.0.0", "--port", "4200"]
CMD ["sh", "./init_app.sh"]
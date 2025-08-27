# Next.js Frontend with CockpitCMS


## Startup
Run the project either via npm or Docker.

#### NPM DEV
```
git clone ...

npm i
npm run dev

open in browser: localhost:3000
```

#### NPM PROD
```
git clone ...

npm i
npm run build
npm start
```

```
PM2 RUN COMMAND:
pm2 start npm --name "projectname-dev" --watch -- run startdev 
pm2 start npm --name "projectname-prod" --watch -- start

```
#### Docker
```
git clone ...

docker build -t projectname-next . 
docker run --name projectname-next -dp 3047:3000 projectname-next

when rebuild --> delete the old container -->
docker ps -a
docker rm CONTAINERID
docker build ....

DOCKER COMPOSE
docker-compose build --no-cache
docker-compose up -d 

DOCKER PIPELINE
cd ~/HOSTDIR; docker-compose build --no-cache; docker-compose up -d

```

## Config
### Next.js Frontend
Set the API-URL & API-TOKEN in `next.config.js` and .env.local for npm-runner.

Set the API-URL in docker-compose.yml for docker-runner.

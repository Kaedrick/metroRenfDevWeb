Démarrage rapide

1. docker compose up -d
2. http://localhost:5001/health
3. http://localhost:8080

Tests

cd api
npm install
npm test

Vérif DB

docker compose exec postgres psql -U app -d dernier_metro -c "select * from config;"
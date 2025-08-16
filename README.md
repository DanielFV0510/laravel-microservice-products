# Laravel Microservice - Products

🚀 Microservicio de ejemplo con **Laravel 12**, **Docker**, **MySQL** y **GitHub Actions CI**.

## 🚀 Tecnologías
- Laravel 12
- PHP 8.2 (FPM)
- MySQL 8
- Nginx (reverse proxy)
- Docker & Docker Compose
- GitHub Actions (CI/CD)

## 🛠 Instalación
```bash
git clone https://github.com/DanielFV0510/laravel-microservice-products
cd laravel-microservice-products
cp .env.example .env
docker-compose up -d --build
docker exec -it ms_laravel_app composer install
docker exec -it ms_laravel_app php artisan key:generate
docker exec -it ms_laravel_app php artisan migrate
docker exec -it ms_laravel_app chmod -R 775 storage bootstrap/cache
docker exec -it ms_laravel_app chown -R www-data:www-data storage bootstrap/cache
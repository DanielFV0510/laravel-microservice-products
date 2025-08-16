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
git clone https://github.com/tu-usuario/laravel-microservice-products.git
cd laravel-microservice-products
cp .env.example .env
docker-compose up -d --build
docker exec -it laravel_app composer install
docker exec -it laravel_app php artisan key:generate

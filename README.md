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
docker exec -it laravel-app php artisan migrate --seed
docker exec -it ms_laravel_app chmod -R 775 storage bootstrap/cache
docker exec -it ms_laravel_app chown -R www-data:www-data storage bootstrap/cache
docker exec -it ms_laravel_app php artisan test
```

## 📡 Endpoints API
- Listar productos: `GET /api/products`
- Crear producto: `POST /api/products`
    * Cuerpo de la solicitud:
    ```json
    {
        "name": "Producto 1",
        "description": "Descripción del producto 1",
        "price": 100.00,
        "stock": 50
    }
    ```
- Mostrar producto: `GET /api/products/{id}`
- Actualizar producto: `PUT /api/products/{id}`
    * Cuerpo de la solicitud:
    ```json
    {
        "name": "Producto 1 Actualizado",
        "description": "Descripción actualizada del producto 1",
        "price": 120.00,
        "stock": 30
    }
    ```
- Eliminar producto: `DELETE /api/products/{id}`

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


# 📦 Orders Service (Node.js + Kafka)

Este microservicio gestiona órdenes y publica eventos en **Apache Kafka** para ser consumidos por otros servicios.

---

## 🚀 Características actuales
- CRUD básico de órdenes (almacenado en memoria).
- API REST con **Express**.
- Publicación de eventos en **Kafka** (`orders` topic).
- Preparado para pruebas automatizadas y CI/CD.

---

## 📂 Estructura del proyecto
```
orders-service/
│── src/
│   ├── controllers/
│   │   └── orders.controller.js
│   ├── kafka/
│   │   ├── producer.js
│   │   └── consumer.js
│   ├── routes/
│   │   └── orders.routes.js
│   ├── server.js
│   └── app.js
│── tests/ 
│── Dockerfile
│── docker-compose.yml
│── package.json
│── README.md
```

---

## ⚙️ Requisitos previos
- **Docker + Docker Compose**  
- **Node.js (última LTS)**  
- **npm o yarn**  

---

## ▶️ Cómo levantar el proyecto


### 3. Levantar Kafka + servicio
```bash
docker-compose up --build
```

### 3.5 Configurar variables de entorno
Crear un archivo `.env` en la raíz del proyecto:

```env
# Puerto del servicio
PORT=4002

# Configuración Kafka
KAFKA_BROKER=localhost:9092
KAFKA_CLIENT_ID=orders-service

# (pendiente para MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=secret
DB_NAME=orders_db
```

### 4. Levantar Kafka + servicio
```bash
docker-compose up --build
```

Esto iniciará:
- Orders Service en `http://localhost:4002`
- Kafka Broker en `localhost:9092`

---

## 📡 Endpoints disponibles

### Crear orden
```http
POST /api/v1/orders/create
Content-Type: application/json

{
  "id": 1,
  "product": "Laptop",
  "qty": 2
}
```
📤 Publica evento en Kafka → `orders` topic

---

### Obtener todas las órdenes
```http
GET /api/v1/orders
```

---

### Obtener una orden por ID
```http
GET /api/v1/orders/:id
```

---

### Eliminar una orden
```http
DELETE /api/v1/orders/:id
```

---

## 📦 Kafka

### Productor
- Envía mensajes al **topic**: `orders`

### Consumidor
- Escucha el topic `orders` y procesa eventos.

Ejemplo de mensaje:
```json
{
  "id": 1,
  "product": "Laptop",
  "qty": 2
}
```

---

## 🧪 Pruebas (pendiente)
- [ ] Unit tests con **Jest + Supertest**
- [ ] Mock de Kafka producer
- [ ] Tests de integración para CRUD

---

## 🔜 Próximos pasos
- [ ] Persistencia en **MySQL**
- [ ] CI/CD con GitHub Actions
- [ ] Integración con otros microservicios

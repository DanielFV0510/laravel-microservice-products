<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ProductTest extends TestCase
{
   use RefreshDatabase;

    public function test_can_list_products(): void {
        Product::factory()->count(3)->create();
        $response = $this->getJson('/api/products');
        $response->assertStatus(200)->assertJsonCount(3);
    }

    public function test_can_create_product(): void {
        $payload = [
            'name' => 'Laptop',
            'description' => 'Laptop gamer',
            'price' => 1999.99,
            'stock' => 10,
        ];
        $response = $this->postJson('/api/products', $payload);
        $response->assertStatus(201)->assertJsonFragment(['name' => 'Laptop']);
    }

    public function test_can_update_product(): void {
        $product = Product::factory()->create();
        $response = $this->putJson("/api/products/{$product->id}", ['stock' => 20]);
        $response->assertStatus(200)->assertJsonFragment(['stock' => 20]);
    }

    public function test_can_delete_product(): void {
        $product = Product::factory()->create();
        $response = $this->deleteJson("/api/products/{$product->id}");
        $response->assertNoContent();
    }
}

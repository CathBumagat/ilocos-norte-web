<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => 1,
            'category' => $this->faker->randomElement(['News', 'Updates', 'Announcements', 'Forums', 'Events', 'Others']),
            'title' => $this->faker->sentence(),
            'body' => $this->faker->paragraph(),
            'slug' => $this->faker->slug(),
            'published' => true,
            'image_path' => 'https://placehold.co/600x400?text=News',
            'date_published' => $this->faker->date(),
            'date_approved' => $this->faker->date(),
        ];
    }
}

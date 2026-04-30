<script setup>
import { usePokemon } from '@/composables/usePokemon'
import { useRouter } from 'vue-router'

const router = useRouter()
const { pokemon, loading, error } = usePokemon()
</script>

<template>
  <div class="container">
    <button class="back-btn" @click="router.back()">← Back</button>

    <p v-if="loading">Carregando...</p>
    <p v-if="error">Erro ao carregar pokemon</p>

    <div v-if="pokemon" class="card">
      <h1>{{ pokemon.name }}</h1>
      <p class="id">#{{ String(pokemon.id).padStart(3, '0') }}</p>

      <img
        v-if="pokemon.sprites.front_default"
        :src="pokemon.sprites.front_default"
        :alt="pokemon.name"
        class="image"
      />

      <div class="types">
        <span v-for="type in pokemon.types" :key="type.type.name" class="type">
          {{ type.type.name }}
        </span>
      </div>

      <div class="stats">
        <div class="stat">
          <strong>Height:</strong> {{ (pokemon.height / 10).toFixed(1) }} m
        </div>
        <div class="stat">
          <strong>Weight:</strong> {{ (pokemon.weight / 10).toFixed(1) }} kg
        </div>
        <div class="stat">
          <strong>Base Exp:</strong> {{ pokemon.base_experience }}
        </div>
        <div class="stat">
          <strong>Abilities:</strong>
          {{ pokemon.abilities.map((a) => a.ability.name).join(', ') }}
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.back-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  background: white;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
  transition: background-color 0.2s;
}

.back-btn:hover {
  background: #f0f0f0;
}

.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 30px;
  max-width: 500px;
  width: 100%;
  text-align: center;
  margin-top: 20px;
}

h1 {
  text-transform: capitalize;
  margin: 0 0 8px 0;
  font-size: 28px;
  color: #333;
}

.id {
  color: #999;
  font-size: 14px;
  margin: 0 0 20px 0;
}

.image {
  width: 150px;
  height: 150px;
  object-fit: contain;
  margin: 20px 0;
}

.types {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin: 20px 0;
  flex-wrap: wrap;
}

.type {
  background: #f0f0f0;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  text-transform: capitalize;
  color: #666;
}

.stats {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.stat {
  font-size: 14px;
  color: #555;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
}

p {
  color: #666;
  font-size: 16px;
}
</style>

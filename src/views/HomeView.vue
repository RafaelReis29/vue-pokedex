<script setup>
import { usePokemons } from '@/composables/usePokemons'
import PokemonList from '@/components/PokemonList.vue'

const { pokemons, loading, error } = usePokemons()
</script>

<template>
  <div class="container">
    <h1>Pokédex</h1>

    <p v-if="loading" class="loading">Carregando...</p>
    <p v-if="error" class="error">Erro ao carregar pokémons</p>
    <PokemonList v-if="!loading && !error" :pokemons="pokemons" />
  </div>
</template>

<style>
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

h1 {
  text-align: center;
  font-size: 36px;
  color: #333;
  margin: 20px 0;
}

.loading,
.error {
  text-align: center;
  font-size: 16px;
  color: #666;
}
</style>

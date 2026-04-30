<script setup>
defineProps({
  pokemons: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="grid">
    <router-link
      v-for="p in pokemons"
      :key="p.name"
      :to="`/pokemon/${p.name}`"
      class="card"
    >
      <img v-if="p.sprite" :src="p.sprite" :alt="p.name" class="image" />
      <div class="info">
        <span class="name">{{ p.name }}</span>
        <span class="id">#{{ String(p.id).padStart(3, '0') }}</span>
      </div>
    </router-link>
  </div>
</template>

<style>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
}

.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  text-decoration: none;
  color: #333;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.image {
  width: 100px;
  height: 100px;
  object-fit: contain;
  margin-bottom: 12px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.name {
  font-weight: 600;
  font-size: 14px;
  text-transform: capitalize;
}

.id {
  font-size: 12px;
  color: #999;
}
</style>

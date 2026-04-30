import { ref, onMounted } from 'vue'
import { fetchPokemons } from '@/services/pokeService'

export function usePokemons() {
  const pokemons = ref([])
  const loading = ref(true)
  const error = ref(null)

  onMounted(async () => {
    try {
      pokemons.value = await fetchPokemons()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  })

  return { pokemons, loading, error }
}

import { ref, onMounted } from 'vue'
import { fetchPokemon } from '@/services/pokeService'
import { useRoute } from 'vue-router'

export function usePokemon() {
  const pokemon = ref(null)
  const loading = ref(true)
  const error = ref(null)
  const route = useRoute()

  onMounted(async () => {
    try {
      pokemon.value = await fetchPokemon(route.params.name)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  })

  return { pokemon, loading, error }
}

const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemons() {
  const res = await fetch(`${BASE_URL}/pokemon?limit=27`)
  if (!res.ok) throw new Error(`Erro ${res.status}`)
  const data = await res.json()

  return data.results.map((pokemon, index) => ({
    name: pokemon.name,
    id: index + 1,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${index + 1}.png`
  }))
}

export async function fetchPokemon(name) {
  const res = await fetch(`${BASE_URL}/pokemon/${name}`)
  if (!res.ok) throw new Error(`Erro ${res.status}`)
  return res.json()
}

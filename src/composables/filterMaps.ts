import type { FilterableProperty } from '@/interfaces/Character'

// Cles exactes des filtres dans le store global : un type plus large
// (`selected${string}`) ferait perdre a toRef le type de la propriete visee.
type FilterStoreKey = 'selectedGender' | 'selectedHobby' | 'selectedPersonality' | 'selectedSpecie'

// Cle de l'etat correspondante dans le store global
export const storeKeyMap = {
  gender: 'selectedGender',
  hobby: 'selectedHobby',
  personality: 'selectedPersonality',
  specie: 'selectedSpecie',
} as const satisfies Record<FilterableProperty, FilterStoreKey>

// Cle i18n au pluriel utilisee pour les libelles
export const pluralMap: Record<FilterableProperty, string> = {
  gender: 'genders',
  hobby: 'hobbies',
  personality: 'personalities',
  specie: 'species',
}

export const FILTER_TYPES = Object.keys(storeKeyMap) as FilterableProperty[]

// Valeur signifiant "aucun filtre" (absente de l'URL)
export const DEFAULT_FILTER_VALUE = 'all'

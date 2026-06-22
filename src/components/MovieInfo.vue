<script setup>

import { ref, computed, onMounted } from "vue";
import { getLanguages } from "@/services/tmdb";

// filmgegevens ophalen
const emit = defineEmits(["close"]);
const props = defineProps({
  movie: Object,
  credits: Object,
  providers: Object,
});
const showMoreInfo = ref(false);
const languages = ref([]);

// zoek regisseur uit de crew array op basis van job
const director = computed(() => {
  return (
    props.credits?.crew?.find((person) => person.job === "Director")?.name || "Onbekend"
  );
});

// zoek schrijver uit de crew array op basis van job
const writer = computed(() => {
  return (
    props.credits?.crew?.find(
      (person) => person.job === "Writer" || person.job === "Screenplay"
    )?.name || "Onbekend"
  );
});

// haalt nederlandse streamingdiensten op
const streamProviders = computed(() => {
  return props.providers?.results?.NL?.flatrate || [];
});

// zet ISO taalcode om naar volledige naam via de API
onMounted(async () => {
  languages.value = await getLanguages();
});
const languageName = computed(() => {
  const lang = languages.value.find((l) => l.iso_639_1 === props.movie.original_language);

  return lang?.english_name || props.movie.original_language;
});
</script>
<template>
  <div class="flex flex-col gap-4 mt-4 mb-4">
    <div
      class="relative w-[95vw] md:w-[50vw] lg:w-[45vw] xl:w-[35vw] max-w-4xl mx-auto border-2 border-secondary rounded-lg p-3 bg-gray-50 shadow-lg"
    >
      <button
        @click="emit('close')"
        class="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold"
      >
        ✕
      </button>
      <div class="flex flex-col md:flex-row md:items-start gap-4">
        <div class="flex flex-col flex-shrink-0 items-center">
          <img
            :src="`https://image.tmdb.org/t/p/w300${movie.poster_path}`"
            :alt="movie.title"
            class="w-32 h-44 md:w-36 md:h-48 rounded-lg object-cover"
          />
          <div class="mt-4 w-full">
            <h3 class="font-bold mb-0">Te streamen op</h3>

            <div v-if="streamProviders.length > 0">
              <div
                v-for="provider in streamProviders"
                :key="provider.provider_id"
                class="text-sm"
              >
                {{ provider.provider_name }}
              </div>
            </div>
            <p v-else class="text-sm">Niet op streaming</p>
          </div>
          <button
            @click="showMoreInfo = !showMoreInfo"
            class="mt-4 w-full bg-secondary text-white rounded-lg py-2"
          >
            {{ showMoreInfo ? "Minder info ▲" : "Meer info ▼ " }}
          </button>
        </div>

        <div class="flex flex-col flex-1">
          <h2 class="font-semibold text-xl md:text-2xl text-left">
            {{ movie.title }}
          </h2>
          <div class="flex flex-wrap gap-3 justify-start">
            <p class="text-yellow-500">⭐ {{ movie.vote_average.toFixed(1) || "Onbekend"}}</p>
            <p class="text-gray-600">
              {{ movie.release_date?.slice(0, 4) || "Onbekend" }}
            </p>
            <p class="text-gray-600">{{ movie.runtime }} min</p>
          </div>
          <div class="flex gap-2 mt-2 flex-wrap">
            <span
              v-for="genre in movie.genres"
              :key="genre.id"
              class="px-2 py-1 rounded-lg bg-primary text-sm text-white"
            >
              {{ genre.name }}
            </span>
          </div>
          <p class="text-gray-600 italic mt-1">{{ movie.tagline }}</p>
          <h2 class="font-bold">Omschrijving</h2>
          <p>{{ movie.overview }}</p>
        </div>
      </div>

      <div v-if="showMoreInfo" class="mt-6 border-t pt-4">
        <div class="flex flex-col gap-2">
          <h3><span class="font-bold">Regisseur:</span> {{ director }}</h3>
          <h3><span class="font-bold">Schrijver:</span> {{ writer }}</h3>
          <h3><span class="font-bold">Oorspronkelijke taal:</span> {{ languageName }}</h3>
          <h3>
            <span class="font-bold">Budget:</span> ${{ movie.budget.toLocaleString() }}
          </h3>
          <h3>
            <span class="font-bold">Opbrengst:</span> ${{
              movie.revenue.toLocaleString()
            }}
          </h3>
        </div>
      </div>
    </div>
  </div>
</template>

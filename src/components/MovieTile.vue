<template>
  <div class="flex flex-col gap-4 mt-4 mb-4">
    <div
      v-for="movie in movies"
      :key="movie.id"
      class="w-[90vw] md:w-[30vw] max-w-4xl flex items-center gap-4 mx-auto border-2 border-secondary rounded-lg p-3 bg-gray-50 shadow-lg"
      @click="handleClick(movie.id)"
    >
      <div class="flex flex-shrink-0">
        <img
          :src="`https://image.tmdb.org/t/p/w200${movie.poster_path}`"
          :alt="movie.title"
          class="w-20 h-30 md:w-24 md:h-36 rounded-lg object-cover"
        />
      </div>
      <div class="flex flex-col">
        <h2 class="font-semibold">{{ movie.title }}</h2>

        <p class="text-gray-600">{{ movie.release_date?.slice(0, 4) || "Onbekend" }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>

// toon films en haal film op met klik
defineProps({
  movies: Array,
});
const emit = defineEmits(["select-movie"]);
const handleClick = (id) => {
  emit("select-movie", id);
};
</script>

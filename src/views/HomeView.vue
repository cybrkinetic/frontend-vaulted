<script setup>
import NavBar from "@/components/NavBar.vue";
import HeroBanner from "@/components/HeroBanner.vue";
import SearchBar from "@/components/SearchBar.vue";
import MovieTile from "@/components/MovieTile.vue";
import MovieInfo from "@/components/MovieInfo.vue";
import { ref } from "vue";
import {
  searchMovies,
  getMovieDetails,
  getMovieCredits,
  getWatchProviders,
} from "@/services/tmdb";

const movies = ref([]);
const selectedMovie = ref(null);
const credits = ref(null);
const providers = ref(null);

// zoek voor film en vul lijst
const search = async (query) => {
  selectedMovie.value = null;
  credits.value = null;
  providers.value = null;
  movies.value = await searchMovies(query);
};

const selectMovie = async (id) => {
  try {
    // als informatie bestaat vul de constants
    const [movieData, creditsData, providerData] = await Promise.all([
      getMovieDetails(id),
      getMovieCredits(id),
      getWatchProviders(id),
    ]);

    selectedMovie.value = movieData;
    credits.value = creditsData;
    providers.value = providerData;
  } catch (error) {
    // anders give alert terug
    console.error("Film niet beschikbaar:", id, error);

    alert("Voor deze titel zijn geen volledige gegevens beschikbaar.");
  }
};
// selectie wissen
const clearSelection = () => {
  selectedMovie.value = null;
  credits.value = null;
  providers.value = null;
};
</script>

<template>
  <main>
    <div>
      <NavBar />
      <HeroBanner />
      <SearchBar @search="search" />
      <MovieTile v-if="!selectedMovie" :movies="movies" @select-movie="selectMovie" />
      <MovieInfo
        v-if="selectedMovie"
        :movie="selectedMovie"
        :credits="credits"
        :providers="providers"
        @close="clearSelection"
      />
    </div>
  </main>
</template>

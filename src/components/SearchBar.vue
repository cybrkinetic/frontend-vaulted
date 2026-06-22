<script setup>

import { MagnifyingGlassIcon } from "@heroicons/vue/24/outline";
import { ref } from "vue";

// zoekactie uitvoeren
const searchTerm = ref("");
const emit = defineEmits(["search"]);
const handleSearch = () => {
  emit("search", searchTerm.value);
};
</script>

<template>
  <div class="w-full max-w-2xl flex flex-col items-center mx-auto">
    <!-- wrapper -->
    <div class="relative w-[90vw] md:w-[55vw] mt-6 md:mt-10">
      <MagnifyingGlassIcon
        class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
      />

      <input
        v-model="searchTerm"
        @input="handleSearch"
        type="text"
        placeholder="Zoek een film..."
        class="w-full pl-12 pr-6 py-3 rounded-lg bg-gray-50 text-black text-lg outline-none shadow-lg border-2 border-primary"
      />
    </div>
  </div>
</template>

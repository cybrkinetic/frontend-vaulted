<template>
  <nav
    class="flex flex-col sm:flex-row items-center justify-between px-4 md:px-6 py-3 gap-3 sm:gap-0 bg-gradient-to-r from-primary via-blue-600 to-secondary text-white"
  >
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 flex justify-center rounded-lg">
        <router-link to="/"><FilmIcon class="w-9 h-8" /></router-link>
      </div>

      <router-link to="/"
        ><h1 class="font-goldman text-xl md:text-2xl tracking-wide">
          Vaulted
        </h1></router-link
      >
    </div>

    <ul class="flex items-center gap-8 font-goldman text-sm">
      <li class="flex items-center gap-2 cursor-pointer hover:opacity-80">
        <router-link to="/"><HomeIcon class="w-5 h-5" /></router-link>
        <router-link to="/">Home</router-link>
      </li>

      <li class="flex items-center gap-2 cursor-pointer hover:opacity-80">
        <router-link to="/contact"><EnvelopeIcon class="w-5 h-5" /></router-link>
        <router-link to="/contact">Contact</router-link>
      </li>
    </ul>
  </nav>
</template>
<script setup>
import { HomeIcon, EnvelopeIcon, FilmIcon } from "@heroicons/vue/24/outline";
</script>

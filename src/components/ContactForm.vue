<template>
  <div class="flex flex-col items-center mt-12">
    <h1 class="font-goldman text-3xl md:text-4xl">Neem contact op!</h1>
    <p class="text-gray-500 mt-3 text-center px-4">
      Heb je een vraag of suggestie? Stuur ons een bericht!
    </p>

    <form
      @submit="sendAlert()"
      class="contact-form flex flex-col mt-8 w-[90vw] max-w-xl bg-white rounded-lg pt-8 pb-4 p-3 md:p-8 gap-2"
    >
      <label>Naam</label>
      <input
        type="text"
        class="border border-secondary rounded px-4 py-2 bg-violet-100 outline-none"
        placeholder="Je naam"
        required
        pattern="[A-Za-z]{1,100}"
      />
      <label>E-mail</label>
      <input
        type="email"
        class="border border-secondary rounded px-4 py-2 bg-violet-100 outline-none"
        placeholder="je@email.com"
        required
        pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
      />
      <label>Bericht</label>
      <textarea
        rows="6"
        class="border border-secondary rounded px-4 py-2 bg-violet-100 outline-none resize-y"
        placeholder="Typ je bericht..."
        required
      ></textarea>
      <button
        type="submit"
        class="mt-4 bg-blue-500 text-white py-3 rounded font-goldman text-xl hover:bg-blue-600 transition"
      >
        Verstuur bericht
      </button>
    </form>
  </div>
</template>
<script setup>
// fake verzending
const sendAlert = () => {
  alert("Bericht verzonden!");
};
</script>

<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
</script>

<template>
  <section class="relative min-h-screen bg-rose-50/20 overflow-hidden">
    <div aria-hidden="true"
      class="pointer-events-none absolute left-28 top-25 -z-10 h-100 w-100 rounded-full bg-primary/10 blur-3xl"></div>
    <div aria-hidden="true"
      class="pointer-events-none absolute right-0 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl">
    </div>
    <div aria-hidden="true"
      class="pointer-events-none absolute -left-24 bottom-4 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"></div>
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </section>
</template>

<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
</script>

<template>
  <section class="bg-rose-50/20 overflow-hidden">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </section>
</template>

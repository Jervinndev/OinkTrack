<script setup>
import { ref } from 'vue'
import { Menu, X } from '@lucide/vue'

const isMenuOpen = ref(false)
</script>

<template>
    <section class="header-section w-full flex flex-col items-center justify-center p-4 fixed z-100 bg-white/98">
        <header class="mx-auto max-w-7xl w-full flex items-center justify-between">
            <div class="flex items-center  gap-2">
                <img src="/src/assets/OinkTrackLogo.jpg" alt="" class="h-12 rounded-xl">
                <div class="text-secondary flex flex-col">
                    <h1 class="font-black text-xl font-Montserrat">OinkTrack</h1>
                    <h2 class="font-Outfit text-sm">Expenses Tracker</h2>
                </div>
            </div>
            <nav class="2xl:flex hidden">
                <ul class="flex gap-4 font-Montserrat font-medium text-secondary">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#faq">FAQ</a>
                    <a href="#how-it-works">How it works</a>
                </ul>
            </nav>
            <div>
                <a href="#download"
                    class="2xl:flex hidden p-2 border border-b-5 border-black rounded-xl bg-primary text-white font-Montserrat">Download
                    Apk</a>
            </div>
            <button type="button" class="2xl:hidden rounded-lg p-2 text-secondary bg-rose-50"
                :aria-expanded="isMenuOpen" aria-controls="mobile-navigation"
                :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
                @click="isMenuOpen = !isMenuOpen">
                <X v-if="isMenuOpen" aria-hidden="true" />
                <Menu v-else aria-hidden="true" />
            </button>
        </header>
        <Transition name="mobile-menu">
            <nav v-if="isMenuOpen" id="mobile-navigation"
                class="2xl:hidden mx-auto mt-4 w-full max-w-7xl border-t border-rose-100 pt-4">
                <ul class="flex flex-col gap-4 font-Montserrat font-medium text-secondary">
                    <li><a href="#home" @click="isMenuOpen = false">Home</a></li>
                    <li><a href="#features" @click="isMenuOpen = false">Features</a></li>
                    <li><a href="#faq" @click="isMenuOpen = false">FAQ</a></li>
                    <li><a href="#how-it-works" @click="isMenuOpen = false">How it works</a></li>
                    <li><a href="#download" @click="isMenuOpen = false"
                            class="inline-block p-2 border border-b-5 border-black rounded-xl bg-primary text-white font-Montserrat">Download
                            Apk</a></li>
                </ul>
            </nav>
        </Transition>
    </section>
</template>

<style scoped>
.header-section {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
    transition: opacity 0.25s ease, transform 0.25s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>

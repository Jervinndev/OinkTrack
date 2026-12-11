import { createApp } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'
import './style.css'
import App from './App.vue'
import router from './router/index.js'

gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis()
lenis.on('scroll', ScrollTrigger.update)

const raf = (time) => lenis.raf(time * 3000)
gsap.ticker.add(raf)
gsap.ticker.lagSmoothing(0)

if (import.meta.hot) {
    import.meta.hot.dispose(() => {
        gsap.ticker.remove(raf)
        lenis.destroy()
    })
}

createApp(App).use(router).mount('#app')

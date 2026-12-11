<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReceiptText, PiggyBank, CirclePlus, UtensilsCrossed, CreditCard, ChartNoAxesColumn, ChevronDown } from '@lucide/vue'

gsap.registerPlugin(ScrollTrigger)

const homeRoot = ref(null)
let revealContext

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    revealContext = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
            gsap.fromTo(element,
                { autoAlpha: 0, y: 32 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 88%',
                        once: true,
                    },
                },
            )
        })
    }, homeRoot.value)
})

onBeforeUnmount(() => revealContext?.revert())

const features = [
    { id: 1, icon: PiggyBank, title: "Remaining Budget", par: "₱3,450 left for this month—still within your safe spending limit." },
    { id: 2, icon: ReceiptText, title: "Total Expenses", par: "₱1, 550 spent across your logged entries in the current period." },
    { id: 3, icon: CirclePlus, title: "Add Expense", par: "Log a new purchase right away and update your SQLite records." },
    { id: 4, icon: UtensilsCrossed, title: "Food & Dining", par: "Highest spending category so far—review recent meals to stay on track." },
    { id: 5, icon: CreditCard, title: "Budget Usage", par: "31% of your total budget is used—pace your daily expenses evenly." },
    { id: 6, icon: ChartNoAxesColumn, title: "Ask Piggy Chat", par: "Check category totals or ask if a new expense fits your budget." },
]

const steps = [
    { id: 1, icon: PiggyBank, title: "Set your budget", par: "Choose a monthly spending limit that works for you." },
    { id: 2, icon: CirclePlus, title: "Log each expense", par: "Add purchases as they happen to keep your records current." },
    { id: 3, icon: ChartNoAxesColumn, title: "Review your progress", par: "Check your totals and adjust your spending when needed." },
]

const insights = [
    { id: 1, icon: ReceiptText, title: "See your activity", par: "Keep your recent expenses together in one clear overview." },
    { id: 2, icon: UtensilsCrossed, title: "Understand categories", par: "Spot which kinds of purchases take the biggest share." },
    { id: 3, icon: CreditCard, title: "Stay within budget", par: "Use your remaining balance to make more confident choices." },
]

const faqItems = [
    { id: 1, question: "What is OinkTrack?", answer: "OinkTrack helps you record everyday expenses and keep an eye on your spending." },
    { id: 2, question: "How do I add an expense?", answer: "Open the add expense screen, enter the purchase details, and save it to your records." },
    { id: 3, question: "Can I set a monthly budget?", answer: "Yes. Set a monthly spending limit and check your remaining budget as you log expenses." },
    { id: 4, question: "Can I see what categories I spend on most?", answer: "Yes. Review your expense categories to see where your money is going." },
    { id: 5, question: "Is OinkTrack free to use?", answer: "Yes. OinkTrack is free to use." },
]
</script>

<template>
    <main ref="homeRoot">
        <!-- Hero boss -->
        <section id="home" class="w-full flex items-center justify-center p-4 2xl:pt-45 pt-25">
            <div class="grid 2xl:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4 mx-auto max-w-7xl w-full">
                <div data-reveal>
                    <h1
                        class="2xl:w-md w-auto 2xl:text-6xl md:text-6xl text-4xl font-extrabold text-secondary font-Montserrat 2xl:leading-20 leading-13">
                        Manage your <span class="text-white p-2 bg-primary">Expenses</span> All the
                        time</h1>
                    <p class="2xl:w-md w-auto mt-4 font-Montserrat font-medium text-xl text-third">Track your daily
                        income and
                        expenses, see where
                        your
                        money
                        goes, and build better
                        spending habits
                        every day.</p>
                    <!-- <p class="mt-4 font-Montserrat font-medium">Log expenses, budgets, contributions, and debts in seconds, then check visual charts and custom colors anytime.</p>
                    <p class="mt-4 font-Montserrat font-medium">Everything stays saved locally on your device so you can track offline with zero hassle.</p> -->
                    <button
                        class="p-3 mt-4 rounded-xl border border-b-5 border-black bg-primary text-white font-Montserrat">Download
                        the
                        Apk</button>
                </div>
                <div class="relative flex" data-reveal>
                    <img src="/src/assets/OinkTrackDashboard.png" alt=""
                        class="absolute 2xl:-top-10 -top-5 2xl:left-50 right-0 md:left-20 z-10 2xl:h-180 md:h-150 h-100 drop-shadow-2xl">
                    <img src="/src/assets/OinkTrackOnboarding.png" alt=""
                        class="2xl:h-180 h-100 md:h-150 drop-shadow-2xl">
                </div>
            </div>
        </section>

        <!-- Features boss -->
        <section id="features" class="w-full flex items-center justify-center p-4 2xl:pt-20 2xl:pb-20 pt-10">
            <div class="grid 2xl:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-4 mx-auto max-w-7xl w-full">
                <div v-for="Fea in features" :key="Fea.id" data-reveal class="bg-white p-6 rounded-3xl">
                    <div class="flex flex-col gap-3">
                        <component :is="Fea.icon" class="text-primary" />
                        <h1 class=" font-Montserrat text-lg font-bold text-secondary">{{ Fea.title }}</h1>
                        <p class="font-medium text-third">{{ Fea.par }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- How it works -->
        <section id="how-it-works" class="w-full flex items-center justify-center p-4 2xl:pt-30 2xl:pb-30 pt-10">
            <div class="2xl:flex flex-row gap-4 mx-auto max-w-7xl w-full">
                <div data-reveal class="flex justify-center">
                    <img src="/src/assets/OinkTrackAdd.png" alt="OinkTrack add expense screen"
                        class="drop-shadow-xl 2xl:w-180 100">
                </div>
                <div data-reveal class="flex flex-col gap-4">
                    <p class="font-Montserrat font-semibold uppercase tracking-wider text-primary">How it works</p>
                    <h1
                        class="2xl:text-6xl text-4xl font-extrabold text-secondary font-Montserrat 2xl:leading-18 leading-12">
                        A simple way to manage your expenses
                    </h1>
                    <p class="font-medium text-third">Get started in three easy steps and keep your everyday spending
                        organized.</p>
                    <div class="grid 2xl:grid-cols-3 grid-cols-1 gap-4">
                        <div v-for="step in steps" :key="step.id" data-reveal
                            class="flex flex-col gap-3 rounded-2xl bg-white p-6">
                            <component :is="step.icon" class="text-primary" />
                            <h2 class="font-Montserrat text-lg font-bold text-secondary">{{ step.title }}</h2>
                            <p class="font-medium text-third">{{ step.par }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Spending overview -->
        <section class="w-full flex items-center justify-center p-4 2xl:pt-20 2xl:pb-30 pt-10">
            <div class="2xl:flex flex-row gap-4 mx-auto max-w-7xl w-full">
                <div data-reveal class="flex flex-col gap-4">
                    <p class="font-Montserrat font-semibold uppercase tracking-wider text-primary">Your money at a
                        glance</p>
                    <h1
                        class="2xl:text-6xl text-4xl font-extrabold text-secondary font-Montserrat 2xl:leading-18 leading-12">
                        Make smarter choices with a clear spending overview
                    </h1>
                    <p class="font-medium text-third">See your activity, understand your spending patterns, and know how
                        much budget you have left.</p>
                    <div class="grid 2xl:grid-cols-3 grid-cols-1 gap-4">
                        <div v-for="insight in insights" :key="insight.id" data-reveal
                            class="flex flex-col gap-3 rounded-2xl bg-white p-6">
                            <component :is="insight.icon" class="text-primary" />
                            <h2 class="font-Montserrat text-lg font-bold text-secondary">{{ insight.title }}</h2>
                            <p class="font-medium text-third">{{ insight.par }}</p>
                        </div>
                    </div>
                </div>
                <div data-reveal class="flex justify-center">
                    <img src="/src/assets/OinkTrackDashboard.png" alt="OinkTrack spending dashboard"
                        class="2xl:w-180 100 drop-shadow-2xl">
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="w-full flex items-center justify-center p-4 2xl:py-20 py-12">
            <div class="mx-auto w-full max-w-4xl">
                <div data-reveal class="mb-8 text-center">
                    <p class="font-Montserrat font-semibold uppercase tracking-wider text-primary">FAQ</p>
                    <h2 class="mt-2 text-4xl font-extrabold text-secondary font-Montserrat">Frequently asked questions
                    </h2>
                </div>
                <div class="flex flex-col gap-3">
                    <details v-for="faq in faqItems" :key="faq.id" data-reveal class="group rounded-2xl bg-white p-5">
                        <summary
                            class="flex cursor-pointer list-none items-center justify-between gap-4 font-Montserrat font-bold text-secondary">
                            {{ faq.question }}
                            <ChevronDown aria-hidden="true"
                                class="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                        </summary>
                        <p class="mt-3 font-medium text-third">{{ faq.answer }}</p>
                    </details>
                </div>
            </div>
        </section>

        <!-- Download Section -->
        <section id="features" class="w-full flex items-center justify-center p-4 2xl:pt-20 2xl:pb-20 pt-10">
            <div class="flex items-center justify-center mx-auto max-w-7xl w-full">
                <div data-reveal class="flex flex-col items-center p-6 rounded-3xl text-center">
                    <h1
                        class="2xl:text-6xl text-4xl font-extrabold text-secondary font-Montserrat 2xl:leading-20 leading-15">
                        Ready to
                        Start Tracking?</h1>
                    <p>Download the APK and start managing your daily money right away—the app is completely free to
                        use.</p>
                    <button
                        class="p-3 w-fit mt-4 rounded-xl border border-b-5 border-black bg-primary text-white font-Montserrat">Download
                        Apk</button>
                </div>
            </div>
        </section>
    </main>
</template>

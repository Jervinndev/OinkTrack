<script setup>
import { Check, X } from '@lucide/vue'

defineProps({
    modelValue: {
        type: Boolean,
        required: true,
    },
    developerEmail: {
        type: String,
        default: '',
    },
})

const emit = defineEmits(['update:modelValue'])
const close = () => emit('update:modelValue', false)

const demoFeatures = [
    'Track daily income and expenses',
    'Set a monthly budget and monitor your remaining balance',
    'Review spending by category and spot patterns',
    'Ask Piggy Chat about your budget and expenses',
]
</script>

<template>
    <Teleport to="body">
        <Transition name="demo-modal">
            <div v-if="modelValue" class="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4"
                @click.self="close" @keydown.esc.window="close">
                <section role="dialog" aria-modal="true" aria-labelledby="demo-modal-title"
                    class="demo-modal__panel relative w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl">
                    <button type="button" aria-label="Close demo request" @click="close"
                        class="absolute right-4 top-4 rounded-lg p-2 text-secondary hover:bg-rose-50">
                        <X aria-hidden="true" class="size-5" />
                    </button>
                    <p class="font-Montserrat font-semibold uppercase tracking-wider text-primary">OinkTrack Web Demo
                    </p>
                    <h2 id="demo-modal-title" class="mt-2 text-3xl font-extrabold text-secondary font-Montserrat">
                        See what you can do
                    </h2>
                    <p class="mt-3 font-medium text-third">
                        Want to try OinkTrack online? Contact the developer to request demo access.
                    </p>
                    <ul class="mt-5 space-y-3 text-left font-medium text-secondary">
                        <li v-for="feature in demoFeatures" :key="feature" class="flex gap-3">
                            <Check aria-hidden="true" class="mt-0.5 size-5 shrink-0 text-primary" />
                            <span>{{ feature }}</span>
                        </li>
                    </ul>
                    <div class="mt-6 grid 2xl:grid-cols-2 grid-cols-1 items-center justify-center gap-3">
                        <a :href="`mailto:${developerEmail}?subject=${encodeURIComponent('OinkTrack web demo access')}`"
                            class="rounded-xl border border-b-5 border-black bg-primary p-3 text-sm font-Montserrat text-white">
                            Contact the developer
                        </a>
                        <button type="button" @click="close"
                            class="inline-block p-3 rounded-xl text-sm border border-b-5 border-black bg-white text-gray-800 font-Montserrat">
                            Maybe later
                        </button>
                    </div>
                    <p class="mt-3 text-sm text-third">
                        Email: {{ developerEmail || 'Add your email in Home.vue' }}
                    </p>
                </section>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.demo-modal-enter-active,
.demo-modal-leave-active {
    transition: opacity 200ms ease;
}

.demo-modal-enter-active .demo-modal__panel,
.demo-modal-leave-active .demo-modal__panel {
    transition: opacity 200ms ease, transform 200ms ease;
}

.demo-modal-enter-from,
.demo-modal-leave-to {
    opacity: 0;
}

.demo-modal-enter-from .demo-modal__panel,
.demo-modal-leave-to .demo-modal__panel {
    opacity: 0;
    transform: scale(0.92);
}
</style>

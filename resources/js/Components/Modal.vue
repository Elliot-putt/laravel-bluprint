<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ close: [] }>();

const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && props.show) {
        emit('close');
    }
};

onMounted(() => document.addEventListener('keydown', closeOnEscape));
onBeforeUnmount(() => document.removeEventListener('keydown', closeOnEscape));
</script>

<template>
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-gray-500/75" aria-hidden="true" @click="emit('close')"></div>
        <div class="relative w-full max-w-lg overflow-hidden rounded-lg bg-white shadow-xl">
            <slot />
        </div>
    </div>
</template>

<template>
    <label class="mb-1 block text-sm font-medium text-gray-900">
        <slot>{{ value }}</slot>
    </label>
</template>

<script setup lang="ts">
defineProps<{ value?: string }>();
</script>

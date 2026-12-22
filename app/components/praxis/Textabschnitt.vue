<script setup lang="ts">
defineProps<{
  titel: string
}>()
</script>

<template>
  <section class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base last:pb-0 lg:grid-cols-[1fr_2fr]">
    <h2 class="text-balance hyphens-auto text-xl font-bold leading-tight md:text-[1.375rem]">
      {{ titel }}
    </h2>
    <div class="max-w-[42em] space-y-4 hyphens-auto">
      <slot />
    </div>
  </section>
</template>

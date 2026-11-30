<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ desktop: string, mobile: string, alt: string, caption?: string }>()
</script>

<template>
  <figure class="app-screenshot">
    <picture>
      <source media="(max-width: 640px)" :srcset="withBase(mobile)">
      <img :src="withBase(desktop)" :alt="alt" loading="lazy" decoding="async">
    </picture>
    <figcaption>
      <span>{{ caption || 'Actual app UI with fictional sample data.' }}</span>
      <span class="originals"><a :href="withBase(desktop)">Desktop image</a><a :href="withBase(mobile)">Mobile image</a></span>
    </figcaption>
  </figure>
</template>

<style scoped>
.app-screenshot { margin: 24px 0; }
picture { display: block; border: 1px solid var(--vp-c-divider); border-radius: 12px; overflow: hidden; background: #100d17; }
img { display: block; width: 100%; height: auto; max-height: 900px; object-fit: contain; margin: 0; }
figcaption { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 16px; margin-top: 8px; font-size: 12px; line-height: 1.6; color: var(--vp-c-text-2); }
.originals { display: flex; flex-wrap: wrap; gap: 12px; }
</style>

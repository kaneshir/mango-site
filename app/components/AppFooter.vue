<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line py-10">
    <div class="wrap flex flex-col gap-4 text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; {{ currentYear }} Mango Software LLC</p>
      <p>
        Hillsboro, Oregon
        <span aria-hidden="true" class="mx-2">/</span>
        <a href="mailto:derek@mangosoft.co" class="hover:text-ink">derek@mangosoft.co</a>
      </p>
    </div>
  </footer>
</template>

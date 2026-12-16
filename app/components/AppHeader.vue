<script setup lang="ts">
const navLinks = [
  { name: 'Where we help', href: '#help' },
  { name: 'How it works', href: '#process' },
  { name: 'Our work', href: '#work' },
  { name: 'About', href: '#about' },
]

const colorMode = useColorMode()

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-page/85 backdrop-blur-md">
    <nav class="wrap flex items-center justify-between py-3" aria-label="Main">
      <a href="#" class="shrink-0">
        <img src="/mango-logo.webp" alt="Mango Software" width="85" height="45" class="h-11 w-auto" />
      </a>

      <div class="flex items-center gap-4 md:gap-7">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="hidden text-muted transition-colors hover:text-ink md:block"
        >
          {{ link.name }}
        </a>
        <button
          type="button"
          class="p-2 text-muted transition-colors hover:text-accent"
          aria-label="Switch between light and dark mode"
          @click="toggleTheme"
        >
          <svg class="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <svg class="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>
        <a href="#contact" class="btn-primary !px-5 !py-2.5">Talk to Derek</a>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const projects = [
  {
    name: 'BlueSkil',
    body: 'An app for hiring and running jobs in the skilled trades.',
    image: '/work/blueskil.webp',
    alt: 'The BlueSkil home page, showing a sample flooring estimate',
    href: 'https://blueskil.com',
    linkText: 'Visit blueskil.com',
  },
  {
    name: 'Redy',
    body: 'Collects and checks the supplier records behind EU product passports.',
    image: '/work/redy.webp',
    alt: 'The Redy home page, introducing EU digital product passports',
    href: 'https://redy.co',
    linkText: 'Visit redy.co',
  },
]
</script>

<template>
  <section id="work" class="section">
    <div class="wrap">
      <h2 class="section-title">What we've built</h2>
      <p class="mt-4 text-xl text-muted">We build and run our own software, too.</p>
      <div class="mt-12 grid gap-8 md:grid-cols-2">
        <article v-for="project in projects" :key="project.name" class="overflow-hidden rounded-2xl border border-line bg-surface">
          <img
            :src="project.image"
            :alt="project.alt"
            width="1264"
            height="790"
            loading="lazy"
            class="h-auto w-full border-b border-line"
          />
          <div class="p-7 md:p-8">
            <h3 class="text-2xl font-bold">{{ project.name }}</h3>
            <p class="mt-2 text-lg leading-relaxed text-muted">{{ project.body }}</p>
            <a :href="project.href" target="_blank" rel="noopener" class="text-link mt-4 inline-block">{{ project.linkText }}</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

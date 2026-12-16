<script setup lang="ts">
const steps = [
  {
    title: 'We look at how you work',
    body: 'We talk to the people doing the job and see where the time goes.',
  },
  {
    title: 'You get a short, plain plan',
    body: "It covers what's worth doing, what it would cost, and where AI isn't the answer.",
  },
  {
    title: 'We build one thing first',
    body: 'We test it on your real work, with your team, before you rely on it.',
  },
  {
    title: 'You own it',
    body: 'We train your people and document everything. Ongoing support is up to you.',
  },
]
</script>

<template>
  <section id="process" class="section border-t border-line">
    <div class="wrap">
      <h2 class="section-title">How it works</h2>
      <ol class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(step, i) in steps" :key="step.title">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-mango-sunrise text-lg font-bold text-mango-dark" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="mt-5 text-lg font-semibold leading-snug">{{ step.title }}</h3>
          <p class="mt-2 leading-relaxed text-muted">{{ step.body }}</p>
        </li>
      </ol>
      <p class="mt-14 max-w-2xl text-xl leading-relaxed">
        <strong class="font-semibold">We build this with your staff, not around them.</strong>
        They know the work best, and they decide what's good enough to use.
      </p>
    </div>
  </section>
</template>

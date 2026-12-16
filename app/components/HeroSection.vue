<script setup lang="ts">
const fields = [
  { label: 'Supplier', value: 'Northside Office Supply' },
  { label: 'Invoice', value: '20418' },
  { label: 'Due', value: 'March 14' },
]
</script>

<template>
  <section class="wrap grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
    <div>
      <h1 class="text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        Practical AI consulting. <span class="gradient-text block w-fit">No tech team required.</span>
      </h1>
      <p class="mt-6 max-w-xl text-xl leading-relaxed text-muted">
        We learn how your business runs, find where AI would actually help, and build it with your team.
      </p>
      <div class="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href="#contact" class="btn-primary">Talk to Derek</a>
        <a href="#work" class="text-link">See what we've built</a>
      </div>
    </div>

    <!-- Illustration: what a finished back-office tool hands to a person -->
    <figure>
      <div class="glow-card p-6 sm:p-8">
        <p class="text-lg font-semibold">Invoice ready to check</p>
        <dl class="mt-4 divide-y divide-line">
          <div v-for="field in fields" :key="field.label" class="flex justify-between gap-4 py-3">
            <dt class="text-muted">{{ field.label }}</dt>
            <dd class="text-right font-medium">{{ field.value }}</dd>
          </div>
          <div class="flex justify-between gap-4 py-3">
            <dt class="text-muted">Total</dt>
            <dd class="text-right font-medium">$1,284.00</dd>
          </div>
        </dl>
        <p class="mt-3 rounded-lg bg-mango-orange/10 px-4 py-3 text-[0.95rem] leading-snug">
          <strong class="font-semibold text-accent">Needs a look:</strong>
          the purchase order says $1,248.00.
        </p>
      </div>
      <figcaption class="mt-7 text-[0.95rem] leading-snug text-muted">
        An example: AI reads the invoice and flags what doesn't match. A person decides what to do.
      </figcaption>
    </figure>
  </section>
</template>

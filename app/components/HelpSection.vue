<script setup lang="ts">
const problems = [
  {
    title: 'Documents pile up',
    body: 'Pull the details out of invoices, forms, contracts and applications, ready for someone to check.',
  },
  {
    title: 'The same information gets typed twice',
    body: 'Move it between email, spreadsheets and the systems you already use.',
  },
  {
    title: 'The same questions keep coming in',
    body: 'Draft replies to customers and staff from your own policies and records.',
  },
  {
    title: 'Reports take days to assemble',
    body: 'Gather the numbers and write a first draft for your team to review.',
  },
  {
    title: 'Staff are already using AI',
    body: "Set clear rules for what's safe to share and what needs a person to check.",
  },
]
</script>

<template>
  <section id="help" class="section border-t border-line">
    <div class="wrap grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
      <h2 class="section-title">Where we can help</h2>
      <dl class="divide-y divide-line border-y border-line">
        <div v-for="item in problems" :key="item.title" class="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
          <dt class="text-lg font-semibold leading-snug">{{ item.title }}</dt>
          <dd class="leading-relaxed text-muted">{{ item.body }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
const contactTopic = useContactTopic()

const problems = [
  {
    title: 'Documents pile up',
    body: "AI pulls the details out of invoices, forms, contracts and applications. Your team checks anything that doesn't match.",
  },
  {
    title: 'The same information gets typed twice',
    body: "We connect your email, spreadsheets and systems so it only gets entered once. Sometimes this doesn't need AI at all.",
  },
  {
    title: 'The same questions keep coming in',
    body: 'AI drafts replies from your own policies and records. Your team reads them before they go out.',
  },
  {
    title: 'Reports take days to assemble',
    body: 'AI gathers the numbers and writes a first draft. Your team reviews it and makes the call.',
  },
  {
    title: 'Staff are already using AI',
    body: "We help you set clear rules for what's safe to share and what needs a person to check.",
  },
]
</script>

<template>
  <div id="help" class="glow-card px-6 pb-2 pt-6 sm:px-8 sm:pt-8">
    <h2 class="text-xl font-bold">What's taking up your team's time?</h2>
    <div class="mt-4 divide-y divide-line">
      <!-- A shared name makes these a native one-at-a-time accordion -->
      <details v-for="(item, i) in problems" :key="item.title" name="problem" :open="i === 0" class="group">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold transition-colors hover:text-accent group-open:text-accent [&::-webkit-details-marker]:hidden">
          {{ item.title }}
          <svg class="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <div class="pb-5">
          <p class="leading-relaxed text-muted lg:min-h-[4.875rem]">{{ item.body }}</p>
          <a href="#contact" class="text-link mt-3 inline-block" @click="contactTopic = item.title">Ask Derek about this</a>
        </div>
      </details>
    </div>
  </div>
</template>

<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  message: '',
})

// Start the message with the picked topic, but never overwrite what someone typed
const contactTopic = useContactTopic()
const starter = (topic: string) => `${topic}. `
watch(contactTopic, (topic, previous) => {
  if (!form.message || form.message === starter(previous)) form.message = starter(topic)
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const hasError = ref(false)

async function handleSubmit() {
  isSubmitting.value = true
  hasError.value = false

  try {
    const response = await fetch('https://formspree.io/f/mrepvpnq', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    })

    if (!response.ok) throw new Error('Failed to send message')

    isSubmitted.value = true
  } catch {
    hasError.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contact" class="section border-t border-line">
    <div class="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 class="section-title">Tell us what's slowing you down</h2>
        <p class="mt-5 max-w-md text-xl leading-relaxed text-muted">
          A few sentences is plenty. Derek will reply, and if AI isn't the right fit, he'll say so.
        </p>
        <p class="mt-6 text-lg">
          Prefer email?
          <a href="mailto:derek@mangosoft.co" class="text-link">derek@mangosoft.co</a>
        </p>
      </div>

      <div aria-live="polite">
        <div v-if="isSubmitted" class="rounded-2xl border border-line bg-surface p-8">
          <p class="text-xl font-semibold">Message sent</p>
          <p class="mt-2 text-lg">Thanks. Derek will get back to you by email.</p>
        </div>

        <form v-else class="space-y-5" @submit.prevent="handleSubmit">
          <div>
            <label for="name" class="mb-2 block font-medium">Name</label>
            <input id="name" v-model="form.name" type="text" autocomplete="name" required class="field" />
          </div>
          <div>
            <label for="email" class="mb-2 block font-medium">Email</label>
            <input id="email" v-model="form.email" type="email" autocomplete="email" required class="field" />
          </div>
          <div>
            <label for="message" class="mb-2 block font-medium">What's taking up your team's time?</label>
            <textarea id="message" v-model="form.message" rows="5" required class="field"></textarea>
          </div>

          <p v-if="hasError" class="font-medium text-red-700 dark:text-red-400">
            Your message didn't send. Please email derek@mangosoft.co instead.
          </p>

          <button type="submit" :disabled="isSubmitting" class="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
            {{ isSubmitting ? 'Sending...' : 'Send message' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

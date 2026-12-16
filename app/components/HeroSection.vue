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

    <ProblemPicker />
  </section>
</template>

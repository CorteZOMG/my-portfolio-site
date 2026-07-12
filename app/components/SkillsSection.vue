<template>
  <section class="section skills-section">
    <div class="container">
      <div class="section-header">
        <h2>{{ $t('skills.title') }}</h2>
        <p class="section-description">{{ $t('skills.description') }}</p>
      </div>

      <div class="skills-list">
        <ul>
          <li v-for="i in 5" :key="i">
            <strong>Skill Area {{ i }}:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.section-description {
  color: var(--text-secondary);
  max-width: 600px;
}

.skills-list ul {
  list-style: none;
  padding: 0;
}

.skills-list li {
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.skills-list li:last-child {
  border-bottom: none;
}

.skills-list strong {
  color: var(--text-primary);
  margin-right: 0.5rem;
}
</style>

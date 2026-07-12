<template>
  <section class="section projects-section">
    <div class="container">
      <div class="section-header">
        <h2>{{ $t('projects.title') }}</h2>
        <p class="section-description">{{ $t('projects.description') }}</p>
      </div>

      <div class="projects-list">
        <div class="project-item" v-for="project in projects" :key="project.id">
          <div class="project-video-wrapper">
            <div class="video-skeleton">
              <span class="skeleton-text">16:9 VIDEO / GIF PLACEHOLDER</span>
            </div>
          </div>
          
          <div class="project-content">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>
            
            <div class="project-details">
              <div class="detail-block">
                <h4>Architecture</h4>
                <p>{{ project.architecture }}</p>
              </div>
              <div class="detail-block">
                <h4>Database Schema</h4>
                <p>{{ project.dbSchema }}</p>
                <div class="er-diagram-skeleton">
                  <span class="skeleton-text">ER DIAGRAM PLACEHOLDER</span>
                </div>
              </div>
            </div>

            <div class="project-tags">
              <span class="tag" v-for="(highlight, i) in project.highlights" :key="i">
                {{ highlight }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import projectsData from '~/data/projects.json'

const projects = ref(projectsData)
</script>

<style scoped>
.section-header {
  margin-bottom: 4rem;
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.section-description {
  color: var(--text-secondary);
  max-width: 600px;
}

.projects-list {
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

.project-item {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.project-video-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--border-color);
  border-radius: var(--border-radius);
  overflow: hidden;
}

.video-skeleton, .er-diagram-skeleton {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--border-color);
}

.er-diagram-skeleton {
  height: 200px;
  margin-top: 1rem;
  border-radius: var(--border-radius);
}

.skeleton-text {
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: var(--text-secondary);
  text-transform: uppercase;
  font-weight: 600;
}

.project-title {
  font-size: 1.75rem;
  margin-bottom: 1rem;
}

.project-description {
  color: var(--text-primary);
  font-size: 1.05rem;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.project-details {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.detail-block h4 {
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
}

.detail-block p {
  color: var(--text-primary);
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid var(--border-color);
}
</style>

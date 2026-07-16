<template>
  <section class="section projects-section">
    <div class="container">
      <div class="section-header">
        <h2>{{ $t('projects.title') }}</h2>
        <p class="section-description">{{ $t('projects.description') }}</p>
      </div>

      <div class="projects-list">
        <div class="project-item" v-for="(project, index) in projects" :key="project.id">
          
          <div class="project-video-wrapper" :class="{ 'is-loaded': loadedMedia[project.id], 'is-error': mediaErrors[project.id] }">
            <video 
              :src="`/videos/${project.id}-demo.mp4`" 
              class="project-media"
              autoplay
              loop
              muted
              playsinline
              @loadeddata="setLoaded(project.id, 'media')"
              @error="setError(project.id, 'media')"
            ></video>
          </div>
          
          <div class="project-content">
            <h3 class="project-title">{{ project[locale].title }}</h3>
            <p class="project-description">{{ project[locale].description }}</p>
            
            <div class="project-details">
              <div class="detail-block">
                <h4>{{ $t('projects.architecture') }}</h4>
                <p>{{ project[locale].architecture }}</p>
              </div>
              <div class="detail-block">
                <h4>{{ $t('projects.dbSchema') }}</h4>
                <p>{{ project[locale].dbSchema }}</p>
                <div class="er-diagram-wrapper" :class="{ 'is-loaded': loadedER[project.id], 'is-error': erErrors[project.id] }">
                  <img 
                    :src="`/images/${project.id}-er.png`" 
                    :alt="`${project[locale].title} ER Diagram`"
                    class="project-er"
                    @load="setLoaded(project.id, 'er')"
                    @error="setError(project.id, 'er')"
                  />
                </div>
              </div>
            </div>

            <div class="project-tags">
              <span class="tag" v-for="(highlight, i) in project[locale].highlights" :key="i">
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
import { useI18n } from 'vue-i18n'
import projectsData from '~/data/projects.json'

const { locale } = useI18n()
const projects = ref(projectsData)

// Track loading state by project ID
const loadedMedia = ref({})
const mediaErrors = ref({})
const loadedER = ref({})
const erErrors = ref({})

const setLoaded = (id, type) => {
  if (type === 'media') loadedMedia.value[id] = true
  if (type === 'er') loadedER.value[id] = true
}

const setError = (id, type) => {
  if (type === 'media') mediaErrors.value[id] = true
  if (type === 'er') erErrors.value[id] = true
}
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

/* Skeletons & Media wrappers */
.project-video-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--border-color); /* Default gray fill */
  border-radius: var(--border-radius);
  overflow: hidden;
  position: relative;
}

.er-diagram-wrapper {
  width: 100%;
  min-height: 200px; /* Base height for skeleton */
  margin-top: 1rem;
  background-color: var(--border-color); /* Default gray fill */
  border-radius: var(--border-radius);
  overflow: hidden;
  position: relative;
}

.project-media, .project-er {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* Specific object-fit for ER diagrams so they don't get cropped */
.project-er {
  object-fit: contain;
  background-color: var(--bg-secondary);
}

.project-video-wrapper.is-loaded,
.er-diagram-wrapper.is-loaded {
  background-color: transparent;
}

.project-video-wrapper.is-loaded .project-media,
.er-diagram-wrapper.is-loaded .project-er {
  opacity: 1;
}

.project-video-wrapper.is-error .project-media,
.er-diagram-wrapper.is-error .project-er {
  display: none; /* Hide broken image icon, leaving the gray background */
}

/* Content */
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

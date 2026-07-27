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
                
                <button class="toggle-er-btn" @click="openER(project.id)">
                  <span class="icon">⤢</span>
                  {{ $t('projects.showER') }}
                </button>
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

  <!-- Fullscreen ER Diagram Lightbox -->
  <Transition name="fade">
    <div v-if="activeER" class="er-lightbox" @click="closeER">
      <div class="er-lightbox-content" @click.stop>
        <button class="er-lightbox-close" @click="closeER">×</button>
        <img :src="`/images/${activeER}-er.png`" alt="ER Diagram Fullscreen" class="er-lightbox-img" />
      </div>
    </div>
  </Transition>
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
const activeER = ref(null)

const openER = (id) => {
  activeER.value = id
  document.body.style.overflow = 'hidden' // Prevent scrolling when modal is open
}

const closeER = () => {
  activeER.value = null
  document.body.style.overflow = ''
}

const setLoaded = (id, type) => {
  if (type === 'media') loadedMedia.value[id] = true
}

const setError = (id, type) => {
  if (type === 'media') mediaErrors.value[id] = true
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
  background-color: var(--border-color); /* Default gray fill */
  border-radius: var(--border-radius);
  overflow: hidden;
  position: relative;
}

.project-media {
  width: 100%;
  height: auto;
  display: block;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-video-wrapper.is-loaded {
  background-color: transparent;
}

.project-video-wrapper.is-loaded .project-media {
  opacity: 1;
}

.project-video-wrapper.is-error .project-media {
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

.toggle-er-btn {
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  width: fit-content;
  text-decoration: none;
  gap: 0.5rem;
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.toggle-er-btn:hover {
  background: var(--bg-secondary);
}

.toggle-er-btn .icon {
  font-family: monospace;
  font-weight: bold;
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

/* Lightbox Styles */
.er-lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  cursor: zoom-out;
  padding: 2rem;
}

.er-lightbox-content {
  position: relative;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: default;
}

.er-lightbox-img {
  max-width: 100%;
  max-height: 85vh;
  object-fit: contain;
  background-color: var(--bg-primary); /* Solid background for transparent PNGs */
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.er-lightbox-close {
  position: absolute;
  top: -40px;
  right: 0;
  background: none;
  border: none;
  color: white;
  font-size: 2.5rem;
  cursor: pointer;
  line-height: 1;
}

/* Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

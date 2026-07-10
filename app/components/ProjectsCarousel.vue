<template>
  <section class="section projects-section">
    <div class="container">
      <div class="section-header text-center">
        <h2 class="text-gradient">{{ $t('projects.title') }}</h2>
        <p class="section-description">{{ $t('projects.description') }}</p>
      </div>

      <div class="carousel-container">
        <button class="nav-btn prev-btn" @click="prevSlide">&larr;</button>
        
        <div class="carousel-track-wrapper">
          <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
            <div class="carousel-slide" v-for="project in projects" :key="project.id">
              <div class="project-card glass-panel">
                <div class="project-visual">
                  <div class="gif-skeleton">
                    <!-- Skeleton UI for GIF -->
                    <div class="skeleton-icon">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                      </svg>
                    </div>
                    <span class="skeleton-text">GIF / Video Placeholder</span>
                  </div>
                </div>
                <div class="project-info">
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
        </div>

        <button class="nav-btn next-btn" @click="nextSlide">&rarr;</button>
      </div>
      
      <div class="carousel-dots">
        <button 
          v-for="(_, index) in projects" 
          :key="index"
          class="dot"
          :class="{ active: currentIndex === index }"
          @click="currentIndex = index"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import projectsData from '~/data/projects.json'

const projects = ref(projectsData)
const currentIndex = ref(0)

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % projects.value.length
}

const prevSlide = () => {
  currentIndex.value = currentIndex.value === 0 
    ? projects.value.length - 1 
    : currentIndex.value - 1
}
</script>

<style scoped>
.section-header {
  margin-bottom: 4rem;
}

.section-description {
  color: var(--text-secondary);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

.carousel-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

.carousel-track-wrapper {
  overflow: hidden;
  flex: 1;
  border-radius: var(--border-radius);
}

.carousel-track {
  display: flex;
  transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
}

.carousel-slide {
  min-width: 100%;
  padding: 0.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

@media (min-width: 992px) {
  .project-card {
    flex-direction: row;
  }
}

.project-visual {
  flex: 1;
  min-height: 300px;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid var(--glass-border);
}

.gif-skeleton {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: var(--text-secondary);
  opacity: 0.5;
  background: repeating-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.02),
    rgba(255, 255, 255, 0.02) 10px,
    transparent 10px,
    transparent 20px
  );
}

.skeleton-text {
  font-size: 0.9rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 600;
}

.project-info {
  flex: 1.5;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.project-title {
  font-size: 2rem;
  margin-bottom: 1rem;
  background: var(--gradient-secondary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.project-description {
  color: var(--text-primary);
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.detail-block {
  margin-bottom: 1.5rem;
}

.detail-block h4 {
  font-size: 1rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.detail-block p {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #d1d1d6;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.tag {
  background: rgba(99, 102, 241, 0.1);
  color: #a5b4fc;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.nav-btn {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-primary);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: scale(1.05);
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--glass-border);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot.active {
  background: var(--gradient-primary);
  transform: scale(1.2);
}
</style>

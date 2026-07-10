<template>
  <div class="layout-wrapper">
    <header class="header glass-panel">
      <div class="container header-content">
        <div class="logo text-gradient">AL.</div>
        <div class="lang-switcher">
          <button 
            @click="setLocale('en')" 
            :class="{ active: locale === 'en' }"
          >EN</button>
          <span class="divider">|</span>
          <button 
            @click="setLocale('uk')" 
            :class="{ active: locale === 'uk' }"
          >UK</button>
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; {{ new Date().getFullYear() }} Artem Lychak. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const { locale, setLocale } = useI18n()
</script>

<style scoped>
.layout-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 1rem 0;
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.05em;
}

.lang-switcher {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 600;
}

.lang-switcher button {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  transition: color 0.3s ease;
  font-weight: 600;
}

.lang-switcher button:hover,
.lang-switcher button.active {
  color: var(--text-primary);
}

.divider {
  color: var(--text-secondary);
  opacity: 0.5;
}

main {
  flex: 1;
  padding-top: 80px; /* offset for fixed header */
}

.footer {
  padding: 2rem 0;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.9rem;
  border-top: 1px solid var(--glass-border);
}
</style>

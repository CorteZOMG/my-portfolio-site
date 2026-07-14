<template>
  <div class="layout-wrapper">
    <header class="header">
      <div class="container header-content">
        <div class="logo">Portfolio</div>
        <div class="lang-switcher">
          <button 
            @click="setLocale('en')" 
            :class="{ active: locale === 'en' }"
          >EN</button>
          <span class="divider">/</span>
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
        <p>&copy; {{ new Date().getFullYear() }} Artem Lychak.</p>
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
  padding: 2rem 0;
  background-color: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.lang-switcher {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.9rem;
}

.lang-switcher button {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  font-weight: 500;
  padding: 0;
  font-size: 0.9rem;
}

.lang-switcher button:hover,
.lang-switcher button.active {
  color: var(--text-primary);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.divider {
  color: var(--border-color);
}

main {
  flex: 1;
}

.footer {
  padding: 2rem 0;
  text-align: left;
  color: var(--text-secondary);
  font-size: 0.85rem;
}
</style>

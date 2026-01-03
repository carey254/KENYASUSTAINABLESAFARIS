<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <nav class="nav">
      <div class="nav__inner">
        <router-link to="/" class="brand">
          <img src="/logo,.png" alt="Sustainable Tourism Logo" class="logo" style="height: 150px; width: auto; object-fit: contain; margin: 10px 0;">
        </router-link>
        <div class="menu">
          <router-link to="/" class="menu__link">Home</router-link>
          <router-link to="/about" class="menu__link">About Us</router-link>
          <router-link to="/destinations" class="menu__link">Destinations</router-link>
          <router-link to="/tours" class="menu__link">Tours</router-link>
          <router-link to="/sustainability" class="menu__link">Sustainability</router-link>
          <router-link to="/contact" class="menu__link">Contact</router-link>
        </div>
      </div>
    </nav>
    <RouterView />
  </div>
</template>

<style>
:root {
  color-scheme: dark;
  --primary-color: #4CAF50;
  --primary-hover: #45a049;
  --text-color: #333;
  --bg-color: #ffffff;
  --nav-bg: rgba(255, 255, 255, 0.98);
  --nav-border: #e0e0e0;
  --nav-text: #333;
  --nav-text-hover: #4CAF50;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
}

body {
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  color: rgba(255, 255, 255, 0.92);
  background: radial-gradient(circle at 10% 10%, rgba(120, 255, 170, 0.18), transparent 45%),
    radial-gradient(circle at 70% 30%, rgba(120, 160, 255, 0.2), transparent 45%),
    linear-gradient(180deg, #05080f, #070b14 40%, #05080f);
}

a {
  color: inherit;
  text-decoration: none;
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--nav-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid var(--nav-border);
  padding: 0.8rem 0;
}

.nav__inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--nav-text);
  text-decoration: none;
  transition: color 0.3s ease;
}

.brand:hover {
  color: var(--nav-text-hover);
}

.logo {
  height: 50px;
  width: auto;
  object-fit: contain;
}

.menu {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.menu__link {
  color: var(--nav-text);
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  padding: 0.5rem 0.8rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  position: relative;
}

.menu__link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.menu__link:hover {
  color: var(--nav-text-hover);
}

.menu__link:hover::after {
  width: 100%;
}

.menu__link.router-link-active {
  color: var(--primary-color);
  font-weight: 600;
}

.menu__link.router-link-active::after {
  width: 100%;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .nav__inner {
    padding: 0 1.5rem;
  }
  
  .menu {
    gap: 1rem;
  }
  
  .menu__link {
    padding: 0.4rem 0.6rem;
    font-size: 0.95rem;
  }
}

@media (max-width: 768px) {
  .nav__inner {
    padding: 0 1rem;
  }
  
  .brand span {
    display: none;
  }
  
  .menu {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--nav-bg);
    padding: 0.8rem 1rem;
    justify-content: space-around;
    border-top: 1px solid var(--nav-border);
    gap: 0.5rem;
  }
  
  .menu__link {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.75rem;
    padding: 0.5rem 0.3rem;
  }
  
  .menu__link i {
    font-size: 1.2rem;
    margin-bottom: 0.2rem;
  }
  
  .menu__link::after {
    display: none;
  }
}
</style>

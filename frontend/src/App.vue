<script setup>
import { RouterView } from 'vue-router'
import AppFooter from '@/components/Footer.vue'
import WhatsAppButton from '@/components/WhatsAppButton.vue'
import { ref, onMounted, onUnmounted } from 'vue';

const isMobileMenuOpen = ref(false);
const isMobile = ref(false);

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768;
  if (!isMobile.value) {
    isMobileMenuOpen.value = false;
  }
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  if (isMobile.value) {
    isMobileMenuOpen.value = false;
  }
};

onMounted(() => {
  checkScreenSize();
  window.addEventListener('resize', checkScreenSize);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkScreenSize);
});
</script>

<template>
  <div class="app">
    <main>
    <nav class="nav">
      <div class="nav__inner">
        <router-link to="/" class="brand">
          <img src="/logo,.png" alt="Sustainable Tourism Logo" class="logo" style="height: 150px; width: auto; object-fit: contain; margin: 10px 0;">
        </router-link>
        
        <!-- Mobile menu button -->
        <button 
          class="mobile-menu-button" 
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle menu"
        >
          <span :class="['hamburger', { 'is-active': isMobileMenuOpen }]">
            <span class="line"></span>
            <span class="line"></span>
            <span class="line"></span>
          </span>
        </button>

        <!-- Desktop Menu -->
        <div class="desktop-menu">
          <router-link to="/about" class="menu__link" @click="closeMobileMenu">About Us</router-link>
          <router-link to="/destinations" class="menu__link" @click="closeMobileMenu">Destinations</router-link>
          <router-link to="/tours" class="menu__link" @click="closeMobileMenu">Tours</router-link>
          <router-link to="/sustainability" class="menu__link" @click="closeMobileMenu">Sustainability</router-link>
          <router-link to="/contact" class="menu__link" @click="closeMobileMenu">Contact</router-link>
          <a href="https://wa.me/254798660259?text=Hi%2C%20I'm%20interested%20in%20booking%20a%20tour" class="menu__link book-now-button" target="_blank" rel="noopener noreferrer" @click="closeMobileMenu">
            Book Now
          </a>
        </div>
      </div>

      <!-- Mobile Menu Overlay -->
      <div :class="['mobile-menu-overlay', { 'active': isMobileMenuOpen }]" @click="closeMobileMenu"></div>

      <!-- Mobile Menu -->
      <div :class="['mobile-menu', { 'active': isMobileMenuOpen }]">
        <router-link to="/about" class="mobile-menu__link" @click="closeMobileMenu">About Us</router-link>
        <router-link to="/destinations" class="mobile-menu__link" @click="closeMobileMenu">Destinations</router-link>
        <router-link to="/tours" class="mobile-menu__link" @click="closeMobileMenu">Tours</router-link>
        <router-link to="/sustainability" class="mobile-menu__link" @click="closeMobileMenu">Sustainability</router-link>
        <router-link to="/contact" class="mobile-menu__link" @click="closeMobileMenu">Contact</router-link>
        <a href="https://wa.me/254798660259?text=Hi%2C%20I'm%20interested%20in%20booking%20a%20tour" class="mobile-menu__link mobile-book-now" target="_blank" rel="noopener noreferrer" @click="closeMobileMenu">
          Book Now
        </a>
      </div>
    </nav>
    <RouterView />
    </main>
    <AppFooter />
    <WhatsAppButton />
    <a 
      href="https://wa.me/254798660259?text=Hi%2C%20I'm%20interested%20in%20your%20safari%20tours%21" 
      class="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.231 8.413 3.488 2.245 2.259 3.481 5.283 3.48 8.458-.003 6.557-5.338 11.891-11.893 11.891-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.61zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.89-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.13-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.964-.94 1.162-.174.195-.347.223-.644.074-.297-.15-1.255-.463-2.39-1.475-.884-.795-1.484-1.761-1.658-2.059-.174-.297-.019-.458.13-.606.136-.135.298-.347.446-.52.146-.174.198-.298.297-.497.099-.198.05-.37-.025-.52-.075-.148-.669-1.611-.913-2.206-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.623.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.13-.272-.21-.57-.347m-2.297 1.256c-.181.055-.99-.189-1.34-1.216l.001-.005c.241-.744.241-1.228 0-1.422-.174-.13-.446-.198-.669-.099-.297.099-1.562.818-1.562 1.947 0 1.265 1.117 2.184 1.264 2.291.148.108 2.095 1.068 3.26.805.446-.101 1.36-.556 1.559-1.093.193-.534.193-.992.148-1.136-.05-.153-.198-.247-.396-.347-.198-.099-1.164-.574-1.34-.644-.174-.064-.3-.099-.446.099-.148.198-.57.644-.702.765-.129.124-.26.165-.446.074-.174-.086-.736-.272-1.402-.868-.517-.462-.866-1.033-1.008-1.205-.13-.173-.015-.267.104-.352.106-.078.248-.198.347-.298.099-.099.132-.173.198-.289.066-.116.033-.223-.016-.314-.05-.074-.446-1.073-.611-1.47-.16-.389-.32-.336-.446-.343-.115-.007-.248-.004-.37-.004a.7.7 0 00-.512.231c-.173.186-.669.653-.669 1.591 0 .939.68 1.846.768 1.973.088.127 1.328 2.026 3.229 2.84.44.188.783.301 1.05.371.475.125.908.097 1.25.059.382-.043.934-.366 1.067-.72.13-.347.13-.644.09-.72-.04-.084-.148-.132-.307-.19"/>
      </svg>
    </a>
  </div>
</template>

<style>
:root {
  --header-height: 80px; /* Height of the navigation bar */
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
  padding-top: var(--header-height); /* Add padding to prevent content from being hidden behind the fixed navbar */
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
  height: var(--header-height); /* Ensure consistent height */
  box-sizing: border-box; /* Include padding in height calculation */
}

/* Ensure the main content starts below the fixed navbar */
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding-top: 1rem; /* Add some space between navbar and content */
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

.desktop-menu {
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

/* Book Now Button Styles */
.book-now-button {
  background-color: #25D366; /* WhatsApp green */
  color: white !important;
  border-radius: 4px;
  padding: 0.5rem 1.2rem !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
  margin-left: 0.5rem;
}

.book-now-button:hover {
  background-color: #128C7E !important; /* Darker green on hover */
  transform: translateY(-2px) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.book-now-button::after {
  display: none !important; /* Remove the underline effect */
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

/* Mobile Menu Button */
.mobile-menu-button {
  display: none;
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  z-index: 1001;
}

.hamburger {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  position: relative;
}

.hamburger .line {
  display: block;
  height: 2px;
  width: 100%;
  background-color: var(--nav-text);
  transition: all 0.3s ease;
}

.hamburger.is-active .line:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.hamburger.is-active .line:nth-child(2) {
  opacity: 0;
}

.hamburger.is-active .line:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* Mobile Menu Overlay */
.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.mobile-menu-overlay.active {
  opacity: 1;
  visibility: visible;
}

/* Mobile Menu */
.mobile-menu {
  position: fixed;
  top: 0;
  right: -280px;
  bottom: 0;
  width: 280px;
  background-color: var(--nav-bg);
  z-index: 1000;
  padding: 80px 20px 40px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
  overflow-y: auto;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
}

.mobile-menu.active {
  transform: translateX(-280px);
}

.mobile-menu__link {
  color: var(--nav-text);
  padding: 15px 0;
  font-size: 1.1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  transition: color 0.3s ease;
}

.mobile-menu__link:hover {
  color: var(--nav-text-hover);
}

.mobile-book-now {
  margin-top: 20px;
  background-color: #25D366;
  color: white !important;
  text-align: center;
  padding: 12px !important;
  border-radius: 4px;
  font-weight: 600;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* Responsive styles */
@media (max-width: 992px) {
  .desktop-menu {
    gap: 1rem;
  }
  
  .menu__link {
    padding: 0.4rem 0.6rem;
    font-size: 0.95rem;
  }
}

@media (max-width: 768px) {
  .nav__inner {
    padding: 0 1.5rem;
    position: relative;
    z-index: 1001;
  }
  
  .desktop-menu {
    display: none;
  }
  
  .mobile-menu-button {
    display: block;
    position: relative;
    z-index: 1002;
  }
  
  .mobile-menu {
    display: flex;
    right: -280px;
    z-index: 1000;
  }
  
  .mobile-menu.active {
    right: 0;
    transform: translateX(0);
  }
  
  .mobile-menu-overlay {
    opacity: 0;
    visibility: hidden;
    z-index: 999;
  }
  
  .mobile-menu-overlay.active {
    opacity: 1;
    visibility: visible;
  }
  
  /* Menu link styles */
  .mobile-menu__link {
    color: var(--nav-text);
    padding: 15px 20px;
    font-size: 1.1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    text-decoration: none;
    display: block;
  }
  
  .mobile-menu__link:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
  
  .mobile-book-now {
    background-color: #25D366;
    color: white !important;
    text-align: center;
    border-radius: 4px;
    margin-top: 10px;
    font-weight: 600;
  }
}
</style>

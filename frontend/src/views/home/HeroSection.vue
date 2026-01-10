<template>
  <header class="hero-section">
    <div class="hero-content">
      <h1 class="hero-title">Discover <span class="highlight">Kenya's</span> Natural Wonders</h1>
      <p class="hero-subtitle">Experience sustainable tourism that preserves our heritage and supports local communities</p>
      <div class="cta-buttons">
        <button @click="$emit('scroll-to-destinations')" class="btn btn-primary">Explore Destinations</button>
        <button @click="$emit('show-video-modal')" class="btn btn-outline">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          Watch Our Story
        </button>
      </div>
    </div>
    <div class="hero-overlay"></div>
    <div class="scroll-indicator" @click="$emit('scroll-to-destinations')">
      <div class="mouse">
        <div class="wheel"></div>
      </div>
      <div class="scroll-text">Scroll Down</div>
    </div>
  </header>
</template>

<script>
import { onMounted } from 'vue';
import { gsap } from 'gsap';

export default {
  name: 'HeroSection',
  emits: ['scroll-to-destinations', 'show-video-modal'],
  setup() {
    onMounted(() => {
      // Hero text animation
      gsap.from('.hero-title, .hero-subtitle, .cta-buttons', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
      });
    });

    return {};
  }
};
</script>

<style scoped>
.hero-section {
  position: relative;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
              url('/Elephant (2).jpg') no-repeat center center/cover;
  color: var(--white);
  text-align: center;
  padding: 0 20px;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 20px;
  line-height: 1.2;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.highlight {
  color: var(--secondary);
  position: relative;
  display: inline-block;
}

.highlight::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 6px;
  background-color: var(--secondary);
  bottom: 5px;
  left: 0;
  z-index: -1;
  opacity: 0.3;
  border-radius: 3px;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 40px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 10;
  animation: bounce 2s infinite;
}

.mouse {
  width: 30px;
  height: 50px;
  border: 2px solid var(--white);
  border-radius: 15px;
  position: relative;
  margin-bottom: 10px;
  opacity: 0.8;
}

.wheel {
  width: 4px;
  height: 8px;
  background-color: var(--white);
  border-radius: 2px;
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  animation: scroll 2s infinite;
}

.scroll-text {
  font-size: 0.9rem;
  color: var(--white);
  opacity: 0.8;
  letter-spacing: 1px;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 1;
}

/* Responsive */
@media (max-width: 992px) {
  .hero-title {
    font-size: 3rem;
  }
  
  .hero-subtitle {
    font-size: 1.3rem;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
    margin-bottom: 30px;
  }
  
  .cta-buttons {
    flex-direction: column;
    gap: 15px;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
    margin: 0 auto;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .scroll-text {
    display: none;
  }
}
</style>

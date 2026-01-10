<template>
  <section class="destinations-section">
    <div class="container">
      <div class="section-header">
        <h2>Featured Destinations</h2>
        <p>Explore our handpicked sustainable destinations across Kenya</p>
      </div>
      
      <div class="carousel-container">
        <div class="carousel-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
          <div v-for="(destination, index) in destinations" :key="index" class="carousel-slide">
            <div class="destination-card">
              <div class="destination-image" :style="{ backgroundImage: `url(${destination.image})` }">
                <div class="destination-overlay">
                  <h3>{{ destination.name }}</h3>
                  <p>{{ destination.location }}</p>
                </div>
              </div>
              <div class="destination-content">
                <p>{{ destination.description }}</p>
                <div class="destination-meta">
                  <span class="eco-rating">
                    <span v-for="i in 5" :key="i" :class="['star', { filled: i <= destination.ecoRating }]">★</span>
                    <span>Eco Rating</span>
                  </span>
                  <button class="btn btn-small" @click="$emit('view-destination', destination)">Explore</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button class="carousel-nav prev" @click="prevSlide" aria-label="Previous">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button class="carousel-nav next" @click="nextSlide" aria-label="Next">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
      
      <div class="carousel-dots">
        <button 
          v-for="(_, index) in destinations" 
          :key="index" 
          :class="['dot', { active: currentSlide === index }]"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default {
  name: 'DestinationsSection',
  props: {
    destinations: {
      type: Array,
      required: true
    }
  },
  emits: ['view-destination'],
  setup() {
    const currentSlide = ref(0);
    let carouselInterval = null;

    const nextSlide = () => {
      currentSlide.value = (currentSlide.value + 1) % destinationsLength.value;
      resetAutoAdvance();
    };

    const prevSlide = () => {
      currentSlide.value = (currentSlide.value - 1 + destinationsLength.value) % destinationsLength.value;
      resetAutoAdvance();
    };

    const goToSlide = (index) => {
      currentSlide.value = index;
      resetAutoAdvance();
    };

    const resetAutoAdvance = () => {
      if (carouselInterval) {
        clearInterval(carouselInterval);
      }
      startAutoAdvance();
    };

    const startAutoAdvance = () => {
      carouselInterval = setInterval(() => {
        nextSlide();
      }, 5000);
    };

    const destinationsLength = computed(() => {
      return props.destinations?.length || 0;
    });

    onMounted(() => {
      gsap.registerPlugin(ScrollTrigger);
      startAutoAdvance();
      
      // Animate on scroll
      gsap.utils.toArray('.destination-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'back.out(1)'
        });
      });
    });

    onUnmounted(() => {
      if (carouselInterval) {
        clearInterval(carouselInterval);
      }
    });

    return {
      currentSlide,
      nextSlide,
      prevSlide,
      goToSlide,
      destinationsLength
    };
  }
};
</script>

<style scoped>
.destinations-section {
  padding: 100px 0;
  position: relative;
  background-color: var(--white);
}

.carousel-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.carousel-track {
  display: flex;
  transition: transform 0.5s ease;
  width: 100%;
}

.carousel-slide {
  min-width: 100%;
  padding: 0 15px;
  box-sizing: border-box;
}

.destination-card {
  background: var(--white);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: var(--transition);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.destination-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.destination-image {
  height: 250px;
  background-size: cover;
  background-position: center;
  position: relative;
  border-radius: 10px 10px 0 0;
}

.destination-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  color: var(--white);
  text-align: left;
}

.destination-overlay h3 {
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.destination-overlay p {
  font-size: 0.9rem;
  opacity: 0.9;
}

.destination-content {
  padding: 25px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.destination-content p {
  margin-bottom: 20px;
  color: var(--text-light);
  flex-grow: 1;
}

.destination-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.eco-rating {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--text-light);
  font-size: 0.9rem;
}

.eco-rating .star {
  color: #ddd;
  font-size: 1.1rem;
  line-height: 1;
}

.eco-rating .star.filled {
  color: #ffc107;
}

.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--white);
  border: none;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: var(--transition);
}

.carousel-nav:hover {
  background: var(--primary);
  color: var(--white);
  transform: translateY(-50%) scale(1.1);
}

.carousel-nav.prev {
  left: 20px;
}

.carousel-nav.next {
  right: 20px;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  gap: 10px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ddd;
  border: none;
  cursor: pointer;
  transition: var(--transition);
}

.dot.active {
  background: var(--primary);
  transform: scale(1.2);
}

/* Responsive */
@media (max-width: 768px) {
  .destinations-section {
    padding: 60px 0;
  }
  
  .carousel-nav {
    width: 40px;
    height: 40px;
  }
  
  .destination-image {
    height: 200px;
  }
  
  .destination-content {
    padding: 15px;
  }
}

@media (max-width: 480px) {
  .carousel-nav {
    width: 36px;
    height: 36px;
    top: 100px;
  }
  
  .carousel-nav.prev {
    left: 10px;
  }
  
  .carousel-nav.next {
    right: 10px;
  }
  
  .destination-overlay h3 {
    font-size: 1.3rem;
  }
  
  .destination-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .btn-small {
    width: 100%;
  }
}
</style>

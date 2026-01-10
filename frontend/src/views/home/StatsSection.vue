<template>
  <section class="stats-section">
    <div class="container">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.id" class="stat-item">
          <animated-number
            :value="stat.value"
            :formatValue="formatNumber"
            :duration="2000"
            :delay="0"
            class="stat-number"
          />
          <p class="stat-label">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { onMounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedNumber from 'animated-number-vue';

export default {
  name: 'StatsSection',
  components: {
    AnimatedNumber
  },
  props: {
    stats: {
      type: Array,
      required: true
    }
  },
  setup() {
    onMounted(() => {
      gsap.registerPlugin(ScrollTrigger);
      
      // Animate stats when they come into view
      gsap.utils.toArray('.stat-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'back.out(1)',
            scrollTrigger: {
              trigger: '.stats-section',
              start: 'top 70%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });

    const formatNumber = (value) => {
      return value.toLocaleString();
    };

    return {
      formatNumber
    };
  }
};
</script>

<style scoped>
.stats-section {
  padding: 80px 0;
  background-color: var(--light-bg);
  position: relative;
  overflow: hidden;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  text-align: center;
}

.stat-item {
  background: var(--white);
  padding: 40px 20px;
  border-radius: 10px;
  box-shadow: var(--shadow);
  transition: var(--transition);
  opacity: 0;
  transform: translateY(30px);
}

.stat-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.stat-number {
  font-size: 3rem;
  font-weight: 800;
  color: var(--primary);
  margin-bottom: 10px;
  display: block;
  line-height: 1;
}

.stat-label {
  font-size: 1.1rem;
  color: var(--text-light);
  font-weight: 500;
}

/* Responsive */
@media (max-width: 992px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-item {
    padding: 30px 15px;
  }
  
  .stat-number {
    font-size: 2.5rem;
  }
}
</style>

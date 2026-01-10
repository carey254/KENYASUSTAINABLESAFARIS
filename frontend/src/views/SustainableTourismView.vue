<template>
  <div class="sustainability-view">
    <!-- Hero Section -->
    <section class="sustainability-hero">
      <div class="hero-content">
        <h1>Our Commitment to Sustainable Tourism</h1>
        <p>Preserving the planet while creating meaningful travel experiences</p>
      </div>
    </section>

    <!-- Initiatives -->
    <section class="initiatives-section">
      <div class="container">
        <div class="section-header">
          <h2>Our Sustainability Initiatives</h2>
          <p>Concrete actions we're taking to make a difference</p>
        </div>
        
        <div class="initiatives-tabs">
          <button 
            v-for="(tab, index) in tabs" 
            :key="index"
            @click="activeTab = index"
            :class="{ active: activeTab === index }"
            class="tab-button"
          >
            {{ tab.title }}
          </button>
        </div>
        
        <div class="initiatives-content">
          <transition name="fade" mode="out-in">
            <div :key="activeTab" class="tab-content">
              <div class="initiative-details">
                <h3>{{ tabs[activeTab].title }}</h3>
                <p>{{ tabs[activeTab].description }}</p>
                <ul v-if="tabs[activeTab].keyPoints">
                  <li v-for="(point, i) in tabs[activeTab].keyPoints" :key="i">
                    <i class="fas fa-check-circle"></i> {{ point }}
                  </li>
                </ul>
                <div v-if="tabs[activeTab].impact" class="impact-metrics">
                  <h4>Our Impact:</h4>
                  <div class="metrics-grid">
                    <div v-for="(metric, i) in tabs[activeTab].impact" :key="i" class="metric">
                      <span class="metric-value">{{ metric.value }}</span>
                      <span class="metric-label">{{ metric.label }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="initiative-image">
                <img :src="tabs[activeTab].image" :alt="tabs[activeTab].title">
              </div>
            </div>
          </transition>
        </div>
      </div>
    </section>

    <!-- Traveler's Pledge -->
    <section class="pledge-section">
      <div class="container">
        <div class="pledge-card">
          <div class="pledge-content">
            <h2>Traveler's Pledge</h2>
            <p>Join us in our commitment to responsible tourism. Take the pledge to travel sustainably and make a positive impact.</p>
            <div class="pledge-points">
              <div class="pledge-item" v-for="(item, index) in pledgeItems" :key="index">
                <i class="fas fa-check"></i>
                <span>{{ item }}</span>
              </div>
            </div>
            <button class="btn-pledge">Take the Pledge</button>
          </div>
          <div class="pledge-image">
            <img src="/Community.webp" alt="Sustainable Travel">
          </div>
        </div>
      </div>
    </section>

    <!-- Partner Section -->
    <section class="partners-section">
      <div class="container">
        <div class="section-header">
          <h2>Our Sustainability Partners</h2>
          <p>Working together with leading organizations to drive positive change</p>
        </div>
        
        <div class="partners-grid">
          <div v-for="(partner, index) in partners" :key="index" class="partner-logo">
            <img :src="partner.logo" :alt="partner.name">
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <h2>Ready to Travel Sustainably?</h2>
        <p>Explore our eco-friendly tours and make a positive impact with your next adventure.</p>
        <router-link to="/tours" class="btn-primary">Explore Tours</router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'SustainableTourismView',
  data() {
    return {
      activeTab: 0,
      tabs: [
        {
          title: 'Carbon Neutral Travel',
          description: 'We are committed to reducing and offsetting the carbon footprint of all our tours and operations.',
          keyPoints: [
            '100% carbon offset for all trips',
            'Investment in renewable energy projects',
            'Low-emission transportation options',
            'Sustainable accommodation partners'
          ],
          impact: [
            { value: '10,000+', label: 'Tons of CO2 offset' },
            { value: '15', label: 'Renewable energy projects supported' },
            { value: '100%', label: 'Carbon neutral operations' }
          ],
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        },
        {
          title: 'Wildlife Conservation',
          description: 'Protecting biodiversity and supporting ethical wildlife experiences that respect animal welfare.',
          keyPoints: [
            'No animal exploitation in our tours',
            'Support for conservation projects',
            'Education on responsible wildlife viewing',
            'Partnerships with ethical sanctuaries'
          ],
          impact: [
            { value: '5,000+', label: 'Acres of habitat protected' },
            { value: '12', label: 'Conservation projects funded' },
            { value: '100%', label: 'Ethical wildlife experiences' }
          ],
          image: 'https://images.unsplash.com/photo-1549608276-5786777e6587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        },
        {
          title: 'Water & Community Support',
          description: 'Providing clean water solutions and supporting community development through sustainable tourism initiatives.',
          keyPoints: [
            'Clean water access projects',
            'Community water management training',
            'Sustainable water infrastructure',
            'Local employment in water projects'
          ],
          impact: [
            { value: '50+', label: 'Water projects completed' },
            { value: '10,000+', label: 'People with clean water access' },
            { value: '100%', label: 'Community-led initiatives' }
          ],
          image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        }
      ],
      pledgeItems: [
        'Respect local cultures and traditions',
        'Minimize plastic and waste',
        'Support local businesses',
        'Choose eco-friendly accommodations',
        'Offset my carbon footprint',
        'Leave no trace in natural areas'
      ],
      partners: [
        { name: 'B', logo: 'https://www.gstcouncil.org/wp-content/uploads/2020/03/gstc-logo-horizontal-lightbg-png-300x80.png' },
        { name: 'A', logo: 'https://www.rainforest-alliance.org/wp-content/uploads/2021/06/ra-logo-full-color-rgb.png' },
        { name: '1t', logo: 'https://www.onepercentfortheplanet.org/content/1/1percent-logo-1.png' },
        { name: 'The', logo: 'https://thelongrun.org/wp-content/uploads/2021/03/TLR_Logo_Black_RGB.png' },
        { name: 'Earth', logo: 'https://earthcheck.org/wp-content/uploads/2020/10/earthcheck-logo.png' }
      ]
    }
  },
  methods: {
    nextTab() {
      this.activeTab = (this.activeTab + 1) % this.tabs.length;
    },
    prevTab() {
      this.activeTab = (this.activeTab - 1 + this.tabs.length) % this.tabs.length;
    }
  },
  mounted() {
    // Auto-rotate tabs every 5 seconds
    setInterval(() => {
      this.activeTab = (this.activeTab + 1) % this.tabs.length;
    }, 5000);
  }
}
</script>

<style scoped>
/* Base Styles */
.sustainability-view {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 50px;
}

.section-header h2 {
  font-size: 2.2rem;
  color: #2c3e50;
  margin-bottom: 15px;
  position: relative;
  display: inline-block;
}

.section-header h2:after {
  content: '';
  position: absolute;
  width: 60px;
  height: 4px;
  background: #4CAF50;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 2px;
}

.section-header p {
  font-size: 1.1rem;
  color: #555;
  margin: 0 auto;
}

/* Hero Section */
.sustainability-hero {
  background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
              url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80');
  background-size: cover;
  background-position: center;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 60px;
  position: relative;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  animation: fadeInUp 0.8s ease-out;
}

.hero-content p {
  font-size: 1.4rem;
  max-width: 800px;
  margin: 0 auto;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

/* Impact Stats */
.impact-stats {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 30px;
  margin: 60px 0;
}

.stat-card {
  background: white;
  border-radius: 10px;
  padding: 30px;
  text-align: center;
  flex: 1;
  min-width: 250px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  width: 80px;
  height: 80px;
  background: #f0f9f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: #4CAF50;
  font-size: 2rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  display: block;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 1.1rem;
  color: #555;
  font-weight: 500;
}

/* Pillars Section */
.pillars-section {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.pillar-card {
  background: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
}

.pillar-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.pillar-icon {
  width: 80px;
  height: 80px;
  background: #f0f9f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: #4CAF50;
  font-size: 2rem;
}

.pillar-card h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 1.4rem;
}

.pillar-card p {
  color: #555;
  margin-bottom: 20px;
  min-height: 60px;
}

.pillar-card ul {
  text-align: left;
  padding-left: 20px;
  margin: 0;
}

.pillar-card li {
  margin-bottom: 8px;
  color: #555;
  position: relative;
  padding-left: 10px;
}

.pillar-card li:before {
  content: '•';
  color: #4CAF50;
  font-weight: bold;
  position: absolute;
  left: -10px;
}

/* Initiatives Section */
.initiatives-section {
  padding: 80px 0;
  background: white;
}

.initiatives-tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 10px;
}

.tab-button {
  padding: 12px 25px;
  border: 2px solid #e0e0e0;
  background: none;
  border-radius: 30px;
  font-weight: 600;
  color: #555;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.tab-button:hover, .tab-button.active {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.initiatives-content {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.tab-content {
  display: flex;
  min-height: 400px;
}

.initiative-details {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.initiative-details h3 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.initiative-details p {
  font-size: 1.05rem;
  color: #555;
  margin-bottom: 25px;
  line-height: 1.7;
}

.initiative-details ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}

.initiative-details li {
  margin-bottom: 12px;
  padding-left: 30px;
  position: relative;
  color: #444;
}

.initiative-details li i {
  position: absolute;
  left: 0;
  top: 2px;
  color: #4CAF50;
}

.impact-metrics {
  margin-top: 30px;
  padding-top: 25px;
  border-top: 1px solid #eee;
}

.impact-metrics h4 {
  margin-bottom: 15px;
  color: #2c3e50;
  font-size: 1.2rem;
}

.metrics-grid {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.metric {
  text-align: center;
  padding: 15px 20px;
  background: #f9f9f9;
  border-radius: 8px;
  min-width: 120px;
}

.metric-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #4CAF50;
  margin-bottom: 5px;
}

.metric-label {
  font-size: 0.9rem;
  color: #666;
}

.initiative-image {
  flex: 1;
  min-height: 100%;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
}

.initiative-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.initiative-image:hover img {
  transform: scale(1.05);
}

/* Pledge Section */
.pledge-section {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9f7ef 100%);
}

.pledge-card {
  display: flex;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.pledge-content {
  flex: 1;
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.pledge-content h2 {
  font-size: 2.2rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.pledge-content p {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 30px;
  line-height: 1.7;
}

.pledge-points {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 30px;
}

.pledge-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #444;
}

.pledge-item i {
  color: #4CAF50;
  font-size: 1.1rem;
}

.btn-pledge {
  align-self: flex-start;
  background: #4CAF50;
  color: white;
  border: none;
  padding: 15px 35px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-pledge:hover {
  background: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(76, 175, 80, 0.3);
}

.pledge-image {
  flex: 1;
  min-height: 400px;
  background-size: cover;
  background-position: center;
}

.pledge-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Partners Section */
.partners-section {
  padding: 80px 0;
  background: white;
}

.partners-grid {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;
  margin-top: 40px;
}

.partner-logo {
  flex: 0 0 calc(20% - 30px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100px;
}

.partner-logo:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.partner-logo img {
  max-width: 100%;
  max-height: 60px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(100%) contrast(0.5);
  opacity: 0.8;
  transition: all 0.3s ease;
}

.partner-logo:hover img {
  filter: grayscale(0) contrast(1);
  opacity: 1;
}

/* CTA Section */
.cta-section {
  text-align: center;
  padding: 80px 0;
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.cta-section p {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto 30px;
  opacity: 0.9;
}

.btn-primary {
  display: inline-block;
  background: white;
  color: #4CAF50;
  text-decoration: none;
  padding: 15px 40px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid white;
}

.btn-primary:hover {
  background: transparent;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .pledge-points {
    grid-template-columns: 1fr;
  }
  
  .partner-logo {
    flex: 0 0 calc(25% - 30px);
  }
}

@media (max-width: 992px) {
  .tab-content {
    flex-direction: column-reverse;
  }
  
  .initiative-image {
    height: 300px;
  }
  
  .pledge-card {
    flex-direction: column;
  }
  
  .pledge-content {
    padding: 40px 30px;
  }
  
  .pledge-image {
    height: 300px;
  }
  
  .partner-logo {
    flex: 0 0 calc(33.333% - 20px);
  }
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  
  .impact-stats {
    flex-direction: column;
    align-items: center;
  }
  
  .stat-card {
    width: 100%;
    max-width: 350px;
  }
  
  .pillars-grid {
    grid-template-columns: 1fr;
  }
  
  .initiatives-tabs {
    flex-direction: column;
  }
  
  .tab-button {
    width: 100%;
  }
  
  .partner-logo {
    flex: 0 0 calc(50% - 20px);
  }
  
  .cta-section h2 {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .hero-content h1 {
    font-size: 2rem;
  }
  
  .section-header h2 {
    font-size: 1.8rem;
  }
  
  .initiative-details, .pledge-content {
    padding: 30px 20px;
  }
  
  .partner-logo {
    flex: 0 0 100%;
    max-width: 250px;
    margin: 0 auto;
  }
  
  .cta-section h2 {
    font-size: 1.8rem;
  }
  
  .btn-primary, .btn-pledge {
    width: 100%;
    text-align: center;
  }
}
</style>
<template>
  <div class="destinations-view">
    <!-- Hero Section -->
    <section class="destinations-hero">
      <div class="hero-content">
        <h1>Explore Sustainable Destinations</h1>
        <p>Discover breathtaking places that prioritize environmental conservation and community well-being</p>
      </div>
    </section>

    <!-- Search and Filter Section -->
    <section class="filters-section">
      <div class="container">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Search destinations..."
            @input="filterDestinations"
          >
          <i class="fas fa-search"></i>
        </div>
        
        <div class="filter-options">
          <div class="filter-group">
            <label>Region</label>
            <select v-model="selectedRegion" @change="filterDestinations">
              <option value="">All Regions</option>
              <option v-for="region in regions" :key="region">{{ region }}</option>
            </select>
          </div>
          
          <div class="filter-group">
            <label>Category</label>
            <select v-model="selectedCategory" @change="filterDestinations">
              <option value="">All Categories</option>
              <option v-for="category in categories" :key="category">{{ category }}</option>
            </select>
          </div>
          
          <div class="filter-group">
            <label>Best Time to Visit</label>
            <select v-model="selectedSeason" @change="filterDestinations">
              <option value="">Any Time</option>
              <option v-for="season in seasons" :key="season">{{ season }}</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Destinations Grid -->
    <section class="destinations-grid">
      <div class="container">
        <div v-if="filteredDestinations.length === 0" class="no-results">
          <i class="fas fa-map-marker-alt"></i>
          <h3>No destinations found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
        
        <div class="destinations-container">
          <div 
            v-for="destination in paginatedDestinations" 
            :key="destination.id" 
            class="destination-card"
            :style="{ backgroundImage: `url(${destination.image})` }"
            @click="viewDestination(destination.id)"
          >
            <div class="destination-overlay">
              <div class="destination-content">
                <div class="destination-header">
                  <h3>{{ destination.name }}</h3>
                  <span class="destination-region">{{ destination.region }}</span>
                </div>
                <p class="destination-excerpt">{{ destination.excerpt }}</p>
                <div class="destination-meta">
                  <span class="meta-item">
                    <i class="fas fa-calendar-alt"></i> {{ destination.bestTime }}
                  </span>
                  <span class="meta-item">
                    <i class="fas fa-leaf"></i> {{ destination.sustainabilityLevel }}
                  </span>
                </div>
                <div class="destination-tags">
                  <span 
                    v-for="(tag, index) in destination.tags" 
                    :key="index"
                    class="tag"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Pagination -->
        <div v-if="filteredDestinations.length > itemsPerPage" class="pagination">
          <button 
            @click="currentPage--" 
            :disabled="currentPage === 1"
            class="pagination-button"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          
          <span class="page-indicator">
            Page {{ currentPage }} of {{ totalPages }}
          </span>
          
          <button 
            @click="currentPage++" 
            :disabled="currentPage === totalPages"
            class="pagination-button"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
    
    <!-- Sustainability Commitment Section -->
    <section class="sustainability-commitment">
      <div class="container">
        <div class="commitment-content">
          <h2>Our Commitment to Sustainable Tourism</h2>
          <p>We carefully select destinations that demonstrate a strong commitment to environmental conservation, cultural preservation, and community empowerment. Each destination in our collection meets strict sustainability criteria.</p>
          <div class="commitment-stats">
            <div class="stat-item">
              <span class="stat-number">100+</span>
              <span class="stat-label"></span>
              <span class="stat-desc">Destinations</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">75%</span>
              <span class="stat-label"></span>
              <span class="stat-desc">In Community Projects</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">50+</span>
              <span class="stat-label"></span>
              <span class="stat-desc">Initiatives Supported</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Newsletter Section -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-content">
          <h2>Get Travel Inspiration</h2>
          <p>Subscribe to our newsletter for sustainable travel tips and exclusive destination guides</p>
          <div class="newsletter-form">
            <input type="email" placeholder="Your email address">
            <button class="btn-subscribe">Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'DestinationsView',
  data() {
    return {
      searchQuery: '',
      selectedRegion: '',
      selectedCategory: '',
      selectedSeason: '',
      currentPage: 1,
      itemsPerPage: 9,
      regions: ['Nairobi', 'Rift Valley', 'Coastal', 'Western', 'Eastern', 'Nyanza', 'Central', 'North Eastern'],
      categories: ['Beach', 'Safari', 'Mountain', 'Lake', 'Cultural', 'Adventure', 'Wildlife', 'Heritage'],
      seasons: ['Dry Season (Jun-Oct)', 'Green Season (Nov-May)'],
      destinations: [
        // Page 1 - Featured Destinations
        {
          id: 1,
          name: 'Maasai Mara National Reserve',
          region: 'Rift Valley',
          excerpt: 'Witness the Great Migration and experience authentic Maasai culture',
          bestTime: 'Jul - Oct',
          sustainabilityLevel: 'High',
          image: '/culture.jpg',
          tags: ['Wildlife', 'Safari', 'Cultural', 'Big Five']
        },
        {
          id: 2,
          name: 'Lake Nakuru Flamingo Haven',
          region: 'Rift Valley',
          excerpt: 'Millions of pink flamingos create a stunning pink shoreline at this alkaline lake',
          bestTime: 'Jan - Mar',
          sustainabilityLevel: 'High',
          image: '/nakuruu.jpg',
          tags: ['Flamingos', 'Bird Watching', 'Photography', 'Wildlife']
        },
        {
          id: 3,
          name: 'Diani Beach',
          region: 'Coastal',
          excerpt: 'Pristine white sandy beaches and turquoise waters perfect for water sports and relaxation',
          bestTime: 'Jan - Mar, Jun - Oct',
          sustainabilityLevel: 'High',
          image: '/beach2.jpg',
          tags: ['Beach', 'Marine Life', 'Water Sports']
        },
        {
          id: 4,
          name: 'Amboseli National Park',
          region: 'Rift Valley',
          excerpt: 'Iconic views of Mount Kilimanjaro and large elephant herds in their natural habitat',
          bestTime: 'Jun - Oct, Jan - Feb',
          sustainabilityLevel: 'High',
          image: '/AMBOSELI.jpg',
          tags: ['Wildlife', 'Safari', 'Photography', 'Elephants']
        },
        {
          id: 5,
          name: 'Bogoria Flamingo Lake',
          region: 'Rift Valley',
          excerpt: 'Home to one of the world\'s largest populations of lesser flamingos',
          bestTime: 'Aug - Oct',
          sustainabilityLevel: 'High',
          image: '/flamingoes.jpg',
          tags: ['Flamingos', 'Bird Watching', 'Hot Springs', 'Scenic']
        },
        {
          id: 6,
          name: 'Mount Kenya',
          region: 'Central',
          excerpt: 'Africa\'s second highest peak offering spectacular trekking and mountaineering',
          bestTime: 'Jan - Feb, Aug - Sep',
          sustainabilityLevel: 'High',
          image: '/mtkenya.jpg',
          tags: ['Mountain', 'Trekking', 'Adventure']
        },
        {
          id: 7,
          name: 'Lamu Old Town',
          region: 'Coastal',
          excerpt: 'UNESCO World Heritage Site with well-preserved Swahili architecture and culture',
          bestTime: 'Jan - Mar, Jun - Oct',
          sustainabilityLevel: 'Very High',
          image: '/twala_cultural_Manyatta.jpg',
          tags: ['Cultural', 'Heritage', 'Beach']
        },
        {
          id: 8,
          name: 'Lake Naivasha',
          region: 'Rift Valley',
          excerpt: 'Freshwater lake with abundant birdlife including flamingos and hippos',
          bestTime: 'Year-round',
          sustainabilityLevel: 'High',
          image: '/Bird..jpg',
          tags: ['Bird Watching', 'Boat Rides', 'Flamingos']
        },
        {
          id: 9,
          name: 'Samburu National Reserve',
          region: 'Northern',
          excerpt: 'Home to unique wildlife species like the Grevy\'s zebra and reticulated giraffe',
          bestTime: 'Jun - Oct, Jan - Mar',
          sustainabilityLevel: 'High',
          image: '/samburu.jpg',
          tags: ['Wildlife', 'Safari', 'Cultural']
        },
        // Page 2 - Additional Destinations
        {
          id: 10,
          name: 'Tsavo National Parks',
          region: 'Coastal',
          excerpt: 'One of the world\'s largest game reserves with diverse landscapes and wildlife',
          bestTime: 'Jan - Mar, Jun - Oct',
          sustainabilityLevel: 'High',
          image: '/TSAVOPARK.jpg',
          tags: ['Wildlife', 'Safari', 'Adventure', 'Big Five']
        },
        {
          id: 11,
          name: 'Hell\'s Gate National Park',
          region: 'Rift Valley',
          excerpt: 'Dramatic scenery, geothermal activity, and excellent for hiking and cycling safaris',
          bestTime: 'Jan - Feb, Jun - Oct',
          sustainabilityLevel: 'High',
          image: '/HellGate.jpg',
          tags: ['Adventure', 'Hiking', 'Cycling', 'Geothermal']
        },
        {
          id: 12,
          name: 'Lake Elementaita',
          region: 'Rift Valley',
          excerpt: 'UNESCO World Heritage Site and important flamingo breeding ground',
          bestTime: 'Jul - Mar',
          sustainabilityLevel: 'High',
          image: '/elemtaita.jpg',
          tags: ['Flamingos', 'Bird Watching', 'Scenic', 'UNESCO']
        },
        {
          id: 13,
          name: 'Ol Pejeta Conservancy',
          region: 'Central',
          excerpt: 'Home to the last two northern white rhinos and other endangered species',
          bestTime: 'Year-round',
          sustainabilityLevel: 'Very High',
          image: '/rhinos.jpg',
          tags: ['Conservation', 'Wildlife', 'Safari', 'Endangered Species']
        },
        {
          id: 14,
          name: 'Kakamega Forest',
          region: 'Western',
          excerpt: 'Kenya\'s only tropical rainforest with unique biodiversity and birdlife',
          bestTime: 'Year-round',
          sustainabilityLevel: 'High',
          image: '/Kakamegaforest.jpg',
          tags: ['Rainforest', 'Bird Watching', 'Hiking', 'Nature Walks']
        },
        {
          id: 15,
          name: 'Meru National Park',
          region: 'Eastern',
          excerpt: 'Diverse landscapes from woodlands to rivers, home to all the Big Five',
          bestTime: 'Jan - Feb, Jun - Sep',
          sustainabilityLevel: 'High',
          image: '/MERUPARK.jpg',
          tags: ['Wildlife', 'Safari', 'Big Five', 'Scenic']
        },
        {
          id: 16,
          name: 'Lake Baringo',
          region: 'Rift Valley',
          excerpt: 'Freshwater lake with over 470 bird species and scenic boat rides',
          bestTime: 'Year-round',
          sustainabilityLevel: 'High',
          image: '/birduniq.jpg',
          tags: ['Bird Watching', 'Boat Rides', 'Scenic', 'Nature']
        },
        {
          id: 17,
          name: 'Aberdare National Park',
          region: 'Central',
          excerpt: 'Moorland, rainforests, and waterfalls with diverse wildlife',
          bestTime: 'Jan - Feb, Jun - Sep',
          sustainabilityLevel: 'High',
          image: '/aberd.jpg',
          tags: ['Mountain', 'Waterfalls', 'Wildlife', 'Hiking']
        },
        {
          id: 18,
          name: 'Lake Magadi',
          region: 'Rift Valley',
          excerpt: 'Soda lake with pink flamingos and hot springs in a remote setting',
          bestTime: 'Jul - Oct',
          sustainabilityLevel: 'High',
          image: '/Magadi.jpg',
          tags: ['Flamingos', 'Hot Springs', 'Scenic', 'Remote']
        }
      ]
    }
  },
  computed: {
    filteredDestinations() {
      return this.destinations.filter(destination => {
        const matchesSearch = 
          destination.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          destination.region.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          destination.excerpt.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          destination.tags.some(tag => tag.toLowerCase().includes(this.searchQuery.toLowerCase()));
          
        const matchesRegion = !this.selectedRegion || destination.region === this.selectedRegion;
        const matchesCategory = !this.selectedCategory || destination.tags.includes(this.selectedCategory);
        const matchesSeason = !this.selectedSeason || destination.bestTime.includes(this.getSeasonMonths(this.selectedSeason));
        
        return matchesSearch && matchesRegion && matchesCategory && matchesSeason;
      });
    },
    totalPages() {
      return Math.ceil(this.filteredDestinations.length / this.itemsPerPage);
    },
    paginatedDestinations() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredDestinations.slice(start, end);
    }
  },
  methods: {
    filterDestinations() {
      this.currentPage = 1; // Reset to first page when filters change
    },
    viewDestination(id) {
      this.$router.push(`/destination/${id}`);
    },
    getSeasonMonths(season) {
      const seasonMonths = {
        'Spring': 'Mar,Apr,May',
        'Summer': 'Jun,Jul,Aug',
        'Autumn': 'Sep,Oct,Nov',
        'Winter': 'Dec,Jan,Feb'
      };
      return seasonMonths[season] || '';
    }
  },
  watch: {
    currentPage() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
</script>

<style scoped>
/* Base Styles */
.destinations-view {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.destinations-hero {
  background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
              url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80');
  background-size: cover;
  background-position: center;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 40px;
  position: relative;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 15px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.hero-content p {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

/* Filters Section */
.filters-section {
  background-color: #f8f9fa;
  padding: 30px 0;
  margin-bottom: 40px;
}

.search-box {
  position: relative;
  max-width: 600px;
  margin: 0 auto 20px;
}

.search-box input {
  width: 100%;
  padding: 15px 20px 15px 50px;
  border: 2px solid #e0e0e0;
  border-radius: 30px;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.search-box input:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2);
}

.search-box i {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: #777;
}

.filter-options {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  max-width: 1000px;
  margin: 0 auto;
}

.filter-group {
  flex: 1;
  min-width: 200px;
  max-width: 250px;
}

.filter-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #444;
  font-size: 0.9rem;
}

.filter-group select {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 25px;
  background-color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 15px center;
  background-size: 16px;
  padding-right: 40px;
}

.filter-group select:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
  background-color: #4CAF50;
  color: white;
}

.filter-group select option {
  background-color: white;
  color: #333;
  padding: 10px;
}

.filter-group select option:checked,
.filter-group select option:hover {
  background-color: #4CAF50;
  color: white;
}

/* Destinations Grid */
.destinations-grid {
  padding: 20px 0 60px;
}

.destinations-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.destination-card {
  position: relative;
  height: 400px;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background-size: cover;
  background-position: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.destination-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.destination-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.2) 50%, rgba(0, 0, 0, 0.1) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 25px;
  color: white;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.destination-card:hover .destination-overlay {
  opacity: 1;
}

.destination-content {
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.destination-card:hover .destination-content {
  transform: translateY(0);
}

.destination-header {
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.destination-header h3 {
  font-size: 1.5rem;
  margin: 0;
  line-height: 1.3;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.destination-region {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(5px);
}

.destination-excerpt {
  margin: 10px 0 15px;
  font-size: 0.95rem;
  line-height: 1.5;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.destination-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.9);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.meta-item i {
  color: #4CAF50;
}

.destination-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.tag {
  background-color: rgba(255, 255, 255, 0.15);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  backdrop-filter: blur(5px);
  transition: all 0.2s ease;
}

.destination-card:hover .tag {
  background-color: rgba(76, 175, 80, 0.9);
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
}

.pagination-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #ddd;
  background-color: white;
  color: #333;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-button:hover:not(:disabled) {
  background-color: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.pagination-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-indicator {
  font-weight: 500;
  color: #555;
}

/* No Results */
.no-results {
  text-align: center;
  padding: 60px 20px;
  grid-column: 1 / -1;
  color: #666;
}

.no-results i {
  font-size: 3rem;
  color: #ddd;
  margin-bottom: 15px;
  display: block;
}

.no-results h3 {
  margin: 0 0 10px;
  color: #444;
}

/* Sustainability Commitment Section */
.sustainability-commitment {
  background-color: #f8f9fa;
  padding: 80px 0;
  margin: 60px 0;
  text-align: center;
}

.commitment-content h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.commitment-content p {
  max-width: 800px;
  margin: 0 auto 40px;
  color: #555;
  line-height: 1.7;
}

.commitment-stats {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 40px;
  margin-top: 50px;
}

.stat-item {
  flex: 1;
  min-width: 200px;
  max-width: 250px;
  padding: 30px 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-5px);
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #4CAF50;
  margin-bottom: 10px;
}

.stat-label {
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.stat-desc {
  font-size: 0.9rem;
  color: #777;
}

/* Newsletter Section */
.newsletter {
  background: linear-gradient(135deg, #4CAF50, #45a049);
  color: white;
  padding: 80px 0;
  text-align: center;
}

.newsletter h2 {
  font-size: 2rem;
  margin-bottom: 15px;
}

.newsletter p {
  max-width: 600px;
  margin: 0 auto 30px;
  font-size: 1.1rem;
  opacity: 0.9;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 10px;
}

.newsletter input[type="email"] {
  flex: 1;
  padding: 15px 20px;
  border: none;
  border-radius: 30px;
  font-size: 1rem;
  color: #333;
}

.newsletter input[type="email"]:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
}

.btn-subscribe {
  background-color: #2c3e50;
  color: white;
  border: none;
  border-radius: 30px;
  padding: 0 30px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-subscribe:hover {
  background-color: #1a252f;
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .destinations-container {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
  
  .hero-content h1 {
    font-size: 2.5rem;
  }
}

@media (max-width: 992px) {
  .filter-group {
    min-width: 160px;
  }
  
  .commitment-stats {
    gap: 20px;
  }
  
  .stat-item {
    min-width: 160px;
  }
}

@media (max-width: 768px) {
  .destinations-hero {
    height: 300px;
  }
  
  .hero-content h1 {
    font-size: 2rem;
  }
  
  .hero-content p {
    font-size: 1rem;
  }
  
  .destinations-container {
    grid-template-columns: 1fr;
  }
  
  .filter-options {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-group {
    max-width: 100%;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .btn-subscribe {
    width: 100%;
    padding: 15px;
    margin-top: 10px;
  }
  
  .commitment-stats {
    flex-direction: column;
    align-items: center;
  }
  
  .stat-item {
    width: 100%;
    max-width: 300px;
  }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 1.8rem;
  }
  
  .pagination {
    gap: 10px;
  }
  
  .page-indicator {
    font-size: 0.9rem;
  }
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

.destination-card {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.destination-card:nth-child(1) { animation-delay: 0.1s; }
.destination-card:nth-child(2) { animation-delay: 0.2s; }
.destination-card:nth-child(3) { animation-delay: 0.3s; }
.destination-card:nth-child(4) { animation-delay: 0.4s; }
.destination-card:nth-child(5) { animation-delay: 0.5s; }
.destination-card:nth-child(6) { animation-delay: 0.6s; }
.destination-card:nth-child(7) { animation-delay: 0.7s; }
.destination-card:nth-child(8) { animation-delay: 0.8s; }
.destination-card:nth-child(9) { animation-delay: 0.9s; }
</style>

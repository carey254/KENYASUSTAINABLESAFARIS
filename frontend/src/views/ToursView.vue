<template>
  <div class="tours-view">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Discover Kenya's Finest Tours</h1>
        <p>Experience the breathtaking beauty of Kenya's diverse landscapes and wildlife while supporting sustainable tourism</p>
      </div>
    </section>

    <!-- Tours Grid -->
    <section class="tours-container">
      <div class="filters">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Search tours..."
            @input="filterTours"
          >
          <i class="fas fa-search"></i>
        </div>
        <div class="filter-options">
          <select v-model="selectedCategory" @change="filterTours">
            <option value="">All Categories</option>
            <option v-for="category in categories" :key="category">{{ category }}</option>
          </select>
          <select v-model="selectedDuration" @change="filterTours">
            <option value="">Any Duration</option>
            <option value="1-3">1-3 days</option>
            <option value="4-7">4-7 days</option>
            <option value="8+">8+ days</option>
          </select>
        </div>
      </div>

      <div class="tours-grid">
        <div v-for="tour in filteredTours" :key="tour.id" class="tour-card">
          <div class="tour-image" :style="{ backgroundImage: `url(${tour.image})` }">
            <span class="tour-badge" :class="tour.difficulty.toLowerCase()">
              {{ tour.difficulty }}
            </span>
          </div>
          <div class="tour-details">
            <div class="tour-header">
              <h3>{{ tour.title }}</h3>
              <span class="tour-price">${{ tour.price }}</span>
            </div>
            <p class="tour-description">{{ tour.description }}</p>
            <div class="tour-meta">
              <span><i class="far fa-clock"></i> {{ tour.duration }} days</span>
              <span><i class="fas fa-map-marker-alt"></i> {{ tour.location }}</span>
            </div>
            <div class="tour-footer">
              <button class="btn btn-primary" @click="viewTourDetails(tour.id)">View Details</button>
              <div class="tour-rating">
                <i v-for="i in 5" :key="i" 
                   :class="i <= tour.rating ? 'fas fa-star' : 'far fa-star'">
                </i>
                <span>({{ tour.reviews }})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter">
      <h2>Stay Updated</h2>
      <p>Subscribe to our newsletter for new tour updates and travel tips</p>
      <div class="newsletter-form">
        <input type="email" placeholder="Enter your email">
        <button class="btn btn-primary">Subscribe</button>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ToursView',
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      selectedDuration: '',
      categories: ['Wildlife', 'Adventure', 'Cultural', 'Beach', 'Mountain', 'Safari'],
      tours: [
        {
          id: 1,
          title: 'Maasai Mara Safari Adventure',
          description: 'Experience the great wildebeest migration and spot the Big Five in their natural habitat at one of Africa\'s most famous game reserves.',
          price: 1200,
          duration: 5,
          location: 'Maasai Mara, Kenya',
          difficulty: 'Moderate',
          rating: 5,
          reviews: 245,
          category: 'Wildlife',
          image: '/carr.jpeg'
        },
        {
          id: 2,
          title: 'Mount Kenya Trek',
          description: 'Conquer the second highest peak in Africa with stunning views of glaciers, lakes, and unique high-altitude vegetation.',
          price: 1800,
          duration: 7,
          location: 'Mount Kenya National Park',
          difficulty: 'Challenging',
          rating: 5,
          reviews: 132,
          category: 'Mountain',
          image: '/mtkenya.jpg'
        },
        {
          id: 3,
          title: 'Diani Beach Getaway',
          description: 'Relax on the pristine white sand beaches of Diani, with opportunities for snorkeling, diving, and water sports.',
          price: 950,
          duration: 7,
          location: 'Diani Beach, Kenya',
          difficulty: 'Easy',
          rating: 4,
          reviews: 189,
          category: 'Beach',
          image: '/beach3.jpg'
        },
        {
          id: 4,
          title: 'Amboseli Elephant Experience',
          description: 'Witness large herds of elephants with the majestic Mount Kilimanjaro as your backdrop in this breathtaking national park.',
          price: 980,
          duration: 3,
          location: 'Amboseli National Park',
          difficulty: 'Easy',
          rating: 5,
          reviews: 204,
          category: 'Wildlife',
          image: '/AMBOSELI.jpg'
        },
        {
          id: 5,
          title: 'Samburu Cultural Safari',
          description: 'Experience the rich culture of the Samburu people while spotting unique wildlife species found north of the equator.',
          price: 1350,
          duration: 4,
          location: 'Samburu National Reserve',
          difficulty: 'Moderate',
          rating: 5,
          reviews: 176,
          category: 'Cultural',
          image: '/culture.jpg'
        },
        {
          id: 6,
          title: 'Lake Nakuru Flamingo Safari',
          description: 'Marvel at the stunning pink flamingo flocks and other bird species at this famous Rift Valley lake.',
          price: 850,
          duration: 2,
          location: 'Lake Nakuru National Park',
          difficulty: 'Easy',
          rating: 4,
          reviews: 156,
          category: 'Wildlife',
          image: '/Bird..jpg'
        }
      ]
    }
  },
  computed: {
    filteredTours() {
      return this.tours.filter(tour => {
        const matchesSearch = tour.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            tour.description.toLowerCase().includes(this.searchQuery.toLowerCase());
        const matchesCategory = !this.selectedCategory || tour.category === this.selectedCategory;
        
        let matchesDuration = true;
        if (this.selectedDuration === '1-3') {
          matchesDuration = tour.duration <= 3;
        } else if (this.selectedDuration === '4-7') {
          matchesDuration = tour.duration >= 4 && tour.duration <= 7;
        } else if (this.selectedDuration === '8+') {
          matchesDuration = tour.duration >= 8;
        }
        
        return matchesSearch && matchesCategory && matchesDuration;
      });
    }
  },
  methods: {
    viewTourDetails(tourId) {
      this.$router.push(`/tour/${tourId}`);
    },
    filterTours() {
      // The computed property will automatically update
      console.log('Filters updated');
    }
  }
}
</script>

<style scoped>
.tours-view {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.hero {
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
              url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80');
  background-size: cover;
  background-position: center;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 40px;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.hero-content {
  max-width: 800px;
  padding: 20px;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.hero p {
  font-size: 1.2rem;
  margin-bottom: 20px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

/* Filters */
.filters {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 500px;
}

.search-box input {
  width: 100%;
  padding: 12px 20px 12px 45px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.search-box input:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
}

.search-box i {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #777;
}

.filter-options {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.filter-options select {
  padding: 10px 15px;
  border: 1px solid #2E7D32;
  border-radius: 25px;
  font-size: 0.9rem;
  background-color: #4CAF50;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
  background-repeat: no-repeat;
  background-position: right 15px top 50%;
  background-size: 12px auto;
  padding-right: 35px;
}

.filter-options select option {
  background-color: white;
  color: #333;
  padding: 8px 15px;
}

.filter-options select:focus {
  outline: none;
  border-color: #1B5E20;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.4);
  background-color: #43A047;
}

/* Tours Grid */
.tours-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.tour-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.tour-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.tour-image {
  height: 220px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.tour-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  color: white;
}

.tour-badge.easy {
  background-color: #4CAF50;
}

.tour-badge.moderate {
  background-color: #2196F3;
}

.tour-badge.challenging {
  background-color: #f44336;
}

.tour-details {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tour-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.tour-header h3 {
  margin: 0;
  font-size: 1.3rem;
  color: #333;
  flex: 1;
  padding-right: 10px;
}

.tour-price {
  font-size: 1.4rem;
  font-weight: 700;
  color: #4CAF50;
  white-space: nowrap;
}

.tour-description {
  color: #666;
  margin-bottom: 15px;
  flex: 1;
  line-height: 1.5;
}

.tour-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  font-size: 0.9rem;
  color: #666;
}

.tour-meta i {
  margin-right: 5px;
  color: #4CAF50;
}

.tour-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background-color: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.tour-rating {
  color: #FFC107;
  font-size: 0.9rem;
}

.tour-rating span {
  color: #666;
  margin-left: 5px;
}

/* Newsletter Section */
.newsletter {
  background-color: #f9f9f9;
  padding: 60px 20px;
  text-align: center;
  border-radius: 10px;
  margin-bottom: 60px;
}

.newsletter h2 {
  margin-bottom: 15px;
  color: #333;
}

.newsletter p {
  color: #666;
  margin-bottom: 25px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 10px;
}

.newsletter input[type="email"] {
  flex: 1;
  padding: 12px 20px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.newsletter input[type="email"]:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
}

/* Responsive Design */
@media (max-width: 992px) {
  .tours-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
  
  .filters {
    flex-direction: column;
    gap: 15px;
  }
  
  .search-box {
    max-width: 100%;
  }
  
  .filter-options {
    width: 100%;
    justify-content: space-between;
  }
  
  .filter-options select {
    flex: 1;
  }
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2.2rem;
  }
  
  .hero p {
    font-size: 1rem;
  }
  
  .tours-grid {
    grid-template-columns: 1fr;
  }
  
  .filter-options {
    flex-direction: column;
    gap: 10px;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .newsletter-form .btn {
    width: 100%;
  }
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.tour-card {
  animation: fadeIn 0.5s ease-out forwards;
  opacity: 0;
}

.tour-card:nth-child(1) { animation-delay: 0.1s; }
.tour-card:nth-child(2) { animation-delay: 0.2s; }
.tour-card:nth-child(3) { animation-delay: 0.3s; }
.tour-card:nth-child(4) { animation-delay: 0.4s; }
.tour-card:nth-child(5) { animation-delay: 0.5s; }
.tour-card:nth-child(6) { animation-delay: 0.6s; }
</style>

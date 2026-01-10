<template>
  <div class="home">
    <!-- Hero Section -->
    <div class="hero">
      <div class="hero-content">
        <h1>Experience Kenya's<br>Wild Side, Responsibly.</h1>
        <p class="subtitle">Luxury for All.</p>
        
        <!-- Search Bar -->
        <div class="search-container">
          <div class="search-field">
            <label>DESTINATION</label>
            <div class="input-with-icon" @click="toggleDestinationDropdown">
              <i class="fas fa-map-marker-alt"></i>
              <input 
                type="text" 
                v-model="selectedDestination" 
                placeholder="Where to?" 
                class="search-input"
                readonly
                @click="toggleDestinationDropdown"
              >
              <i class="fas fa-chevron-down dropdown-arrow"></i>
            </div>
            <div v-if="showDestinationDropdown" class="dropdown-menu">
              <div 
                v-for="destination in destinations" 
                :key="destination"
                class="dropdown-item"
                @click="selectDestination(destination)"
              >
                {{ destination }}
              </div>
            </div>
          </div>
          
          <div class="search-field">
            <label>WHEN</label>
            <div class="input-with-icon">
              <i class="far fa-calendar"></i>
              <input 
                type="date" 
                v-model="selectedDate" 
                :min="minDate"
                class="search-input"
              >
            </div>
          </div>
          
          <div class="search-field">
            <label>GUESTS</label>
            <div class="input-with-icon guests-input">
              <i class="fas fa-user"></i>
              <input 
                type="number" 
                v-model.number="selectedGuests" 
                min="1" 
                max="20"
                class="search-input"
                @input="validateGuestCount"
              >
              <div class="number-stepper">
                <button type="button" class="step-button" @click="incrementGuests">
                  <i class="fas fa-chevron-up"></i>
                </button>
                <button type="button" class="step-button" @click="decrementGuests">
                  <i class="fas fa-chevron-down"></i>
                </button>
              </div>
            </div>
          </div>
          
          <button class="search-button" @click="performSearch">
            <i class="fas fa-search"></i>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Testimonials Section -->
    <div class="testimonials-section">
      <div class="testimonials-header">
        <div class="header-content">
          <h2>Trusted by 2,000+ Explorers</h2>
          <p class="section-subtitle">Real stories from the wild.</p>
        </div>
        <button class="view-all-btn">Verified Reviews</button>
      </div>
      
      <div class="testimonials-container">
        <div class="testimonials-scroll">
          <div class="testimonial-card" v-for="review in reviews" :key="review.id">
            <div class="stars">
              <i class="fas fa-star" v-for="i in 5" :key="i"></i>
            </div>
            <p class="testimonial-text">"{{ review.text }}"</p>
            <div class="testimonial-author">
              <span class="author-name">{{ review.author }}</span>
              <span class="author-location">{{ review.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Popular Tours Section -->
    <div class="tours-section">
      <div class="tours-header">
        <div class="header-content">
          <span class="section-tag">Curated Experiences</span>
          <div class="header-row">
            <div>
              <h2>Popular Itineraries</h2>
              <p class="section-subtitle">Handpicked packages that blend adventure with sustainability.</p>
            </div>
            <a href="/destinations" class="view-all-destinations">
              View All Destinations
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div class="tours-container">
        <button class="nav-arrow left-arrow" @click="scrollTours('left')">
          <i class="fas fa-chevron-left"></i>
        </button>
        
        <div class="tours-grid" ref="toursGrid">
          <!-- Tsavo West Safari -->
          <div class="tour-card">
            <div class="tour-image" style="background-image: url('/MERUPARK.jpg');">
              <div class="tour-tag">Safari</div>
            </div>
            <div class="tour-content">
              <h3>3 Days Tsavo West</h3>
              <p class="tour-subtitle">3 Days Tsavo West</p>
              <div class="tour-meta">
                <span class="tour-starting">Starting from</span>
                <span class="tour-price">KES 189,000</span>
              </div>
              <button class="tour-button">Get Itinerary</button>
            </div>
          </div>
          
          <!-- Diani Beach Retreat -->
          <div class="tour-card">
            <div class="tour-image" style="background-image: url('/diani.png');">
              <div class="tour-tag">Coast</div>
            </div>
            <div class="tour-content">
              <h3>Diani Beach Retreat</h3>
              <p class="tour-subtitle">Diani Beach Retreat</p>
              <div class="tour-meta">
                <span class="tour-starting">Starting from</span>
                <span class="tour-price">KES 85,000</span>
              </div>
              <button class="tour-button">Get Itinerary</button>
            </div>
          </div>
          
          <!-- Mt Kenya Adventure -->
          <div class="tour-card">
            <div class="tour-image" style="background-image: url('/mtkenya.jpg');">
              <div class="tour-tag">Hiking</div>
            </div>
            <div class="tour-content">
              <h3>Mt Kenya Adventure</h3>
              <p class="tour-subtitle">Mt Kenya Adventure</p>
              <div class="tour-meta">
                <span class="tour-starting">Starting from</span>
                <span class="tour-price">KES 120,000</span>
              </div>
              <button class="tour-button">Get Itinerary</button>
            </div>
          </div>
        </div>
        
        <button class="nav-arrow right-arrow" @click="scrollTours('right')">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
    
    <!-- Chat Icon -->
    <div class="chat-icon">
      <i class="fas fa-comment-dots"></i>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      selectedDestination: '',
      selectedDate: '',
      selectedGuests: 1,
      showDestinationDropdown: false,
      showGuestsDropdown: false,
      destinations: [
        'Diani',
        'Karura Forest',
        'Amboseli',
        'Mt. Kenya Hiking',
        'Maasai Mara',
        'L. Nakuru',
        'Naivasha',
        'Aberdare',
        'Thomson Falls'
      ],
      reviews: [
        {
          id: 1,
          rating: 5,
          text: "Booked Diani in 5 mins. The whatsapp team was super responsive!",
          author: "Justin M.",
          location: "Diani Beach"
        },
        {
          id: 2,
          rating: 5,
          text: "Incredible definition of luxury on a budget. The camp was perfect.",
          author: "Sarah K.",
          location: "Masai Mara"
        },
        {
          id: 3,
          rating: 5,
          text: "Safe, well organized, and exactly as promised. Highly recommend.",
          author: "David O.",
          location: "Mt Kenya"
        },
        {
          id: 4,
          rating: 5,
          text: "Saw the big 5! The driver was very knowledgeable.",
          author: "Amani T.",
          location: "Amboseli"
        },
        {
          id: 5,
          rating: 5,
          text: "The beachfront location was breathtaking. Waking up to the ocean view was magical.",
          author: "The Johnson Family",
          location: "Diani Beach"
        },
        {
          id: 6,
          rating: 5,
          text: "The marine life was incredible! Snorkeling in the coral reef was the highlight of our trip.",
          author: "Emma L.",
          location: "Diani Beach"
        }
      ],
      minDate: new Date().toISOString().split('T')[0] // Today's date in YYYY-MM-DD format
    }
  },
  computed: {
    guestText() {
      return `${this.selectedGuests} ${this.selectedGuests === 1 ? 'Guest' : 'Guests'}`;
    }
  },
  methods: {
    toggleDestinationDropdown() {
      this.showDestinationDropdown = !this.showDestinationDropdown;
    },
    selectDestination(destination) {
      this.selectedDestination = destination;
      this.showDestinationDropdown = false;
    },
    incrementGuests() {
      if (this.selectedGuests < 20) {
        this.selectedGuests++;
      }
    },
    decrementGuests() {
      if (this.selectedGuests > 1) {
        this.selectedGuests--;
      }
    },
    validateGuestCount() {
      // Ensure the value is a number and within bounds
      if (isNaN(this.selectedGuests) || this.selectedGuests < 1) {
        this.selectedGuests = 1;
      } else if (this.selectedGuests > 20) {
        this.selectedGuests = 20;
      } else {
        this.selectedGuests = Math.floor(this.selectedGuests); // Ensure it's an integer
      }
    },
    performSearch() {
      // Handle search functionality here
      console.log('Searching for:', {
        destination: this.selectedDestination,
        date: this.selectedDate,
        guests: this.selectedGuests
      });
      // You can add your search logic here
    },
    handleClickOutside(event) {
      if (this.showDestinationDropdown && !event.target.closest('.search-field:first-child')) {
        this.showDestinationDropdown = false;
      }
    },
    scrollTours(direction) {
      const container = this.$refs.toursGrid;
      const scrollAmount = 300; // Adjust this value to control scroll distance
      
      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  },
  mounted() {
    // Add click outside handler for dropdowns
    document.addEventListener('click', this.handleClickOutside);
    
    // Add Font Awesome if not already loaded
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
  },
  beforeUnmount() {
    // Clean up the event listener when the component is destroyed
    document.removeEventListener('click', this.handleClickOutside);
  }
}
</script>

<style scoped>
.home {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  background-image: url('/hero.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 20px;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  width: 100%;
  padding: 0 20px;
}

.hero h1 {
  font-size: 4.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.6);
  line-height: 1.2;
  letter-spacing: -0.5px;
}

.subtitle {
  font-size: 2rem;
  margin-bottom: 3rem;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
  font-weight: 500;
}

/* Search Container */
.search-container {
  display: flex;
  background: white;
  border-radius: 50px;
  padding: 5px 5px 5px 20px;
  max-width: 1000px;
  margin: 0 auto;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  position: relative;
  height: 80px;
  align-items: center;
}

.search-field {
  flex: 1;
  padding: 0 15px;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.search-field:not(:last-child)::after {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 40%;
  width: 1px;
  background-color: #e0e0e0;
}

.search-field label {
  display: block;
  font-size: 0.7rem;
  color: #666;
  margin-bottom: 4px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-align: left;
  padding-left: 10px;
}

.input-with-icon {
  display: flex;
  align-items: center;
  position: relative;
  cursor: pointer;
  height: 40px;
  padding: 0 10px;
}

.input-with-icon i:first-child {
  color: #4CAF50;
  font-size: 1rem;
  margin-right: 10px;
  width: 16px;
  text-align: center;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  padding: 8px 5px;
  font-size: 0.95rem;
  color: #333;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  height: 100%;
  -moz-appearance: textfield; /* Firefox */
}

.search-input::-webkit-outer-spin-button,
.search-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.search-input::placeholder {
  color: #999;
  opacity: 1;
}

/* Number Stepper Styles */
.guests-input {
  position: relative;
  padding-right: 40px !important; /* Make room for the stepper buttons */
}

.number-stepper {
  position: absolute;
  right: 5px;
  top: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 24px;
}

.step-button {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 2px 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  transition: color 0.2s;
  outline: none;
}

.step-button:hover {
  color: #4CAF50;
}

.step-button:active {
  transform: scale(0.9);
}

.step-button:disabled {
  color: #ddd;
  cursor: not-allowed;
}

/* Dropdown Styles */
.dropdown-arrow {
  color: #666;
  font-size: 0.7rem;
  margin-left: 5px;
  transition: transform 0.2s;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  max-height: 250px;
  overflow-y: auto;
  animation: fadeIn 0.2s ease-out;
  text-align: left;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.dropdown-item {
  padding: 10px 20px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 0.95rem;
  color: #444;
}

.dropdown-item:hover {
  background-color: #f8f8f8;
  color: #4CAF50;
}

/* Date Picker Styling */
input[type="date"] {
  position: relative;
  padding-right: 25px;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  position: absolute;
  right: 0;
  top: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.input-with-icon[data-has-date]::after {
  content: "\f073";
  font-family: "Font Awesome 5 Free";
  font-weight: 400;
  position: absolute;
  right: 15px;
  color: #666;
  pointer-events: none;
  font-size: 0.9rem;
}

/* Search Button */
.search-button {
  background: #4CAF50;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  margin-left: 10px;
  flex-shrink: 0;
}

.search-button:hover {
  background-color: #45a049;
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
}

.search-button i {
  font-size: 1.2rem;
}

/* Testimonials/Global Community Section */
.testimonials-section {
  padding: 60px 0;
  background-color: #fff;
  position: relative;
}

.testimonials-header {
  max-width: 1200px;
  margin: 0 auto 30px;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-content h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin: 0 0 5px 0;
  font-weight: 700;
}

.section-subtitle {
  color: #7f8c8d;
  margin: 0;
  font-size: 1.1rem;
  max-width: 600px;
  line-height: 1.6;
}

.view-all-btn {
  background: none;
  border: 1px solid #4CAF50;
  color: #4CAF50;
  padding: 8px 20px;
  border-radius: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-all-btn:hover {
  background-color: #4CAF50;
  color: white;
}

.testimonials-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.testimonials-scroll {
  display: flex;
  gap: 20px;
  padding: 10px 30px;
  overflow-x: auto;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Firefox */
}

.testimonials-scroll::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.testimonial-card {
  min-width: 320px;
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  flex-shrink: 0;
  border: 1px solid #eee;
  display: flex;
  flex-direction: column;
  height: 220px;
}

.testimonial-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.stars {
  color: #FFD700;
  margin-bottom: 15px;
  font-size: 0.9rem;
  letter-spacing: 2px;
}

.testimonial-text {
  font-size: 0.95rem;
  color: #2c3e50;
  line-height: 1.6;
  margin: 0 0 20px 0;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.testimonial-author {
  display: flex;
  flex-direction: column;
  margin-top: auto;
}

.author-name {
  font-size: 0.95rem;
  color: #2c3e50;
  font-weight: 600;
  margin-bottom: 3px;
}

.author-location {
  font-size: 0.85rem;
  color: #7f8c8d;
  font-weight: 400;
}

/* Responsive Design */
@media (max-width: 768px) {
  .testimonials-header {
    padding: 0 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .header-content h2 {
    font-size: 1.6rem;
  }
  
  .view-all-btn {
    align-self: flex-start;
  }
  
  .testimonials-scroll {
    padding: 10px 20px;
  }
  
  .testimonial-card {
    min-width: 250px;
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .testimonial-card {
    min-width: 280px;
    height: 240px;
  }
  
  .testimonial-text {
    font-size: 0.95rem;
    -webkit-line-clamp: 5;
  }
  
  .author-name {
    font-size: 0.9rem;
  }
  
  .author-location {
    font-size: 0.8rem;
  }
}

/* Popular Tours Section */
.tours-section {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.tours-header {
  max-width: 1200px;
  margin: 0 auto 50px;
  padding: 0 30px;
}

.header-content {
  max-width: 100%;
  margin: 0 auto;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.view-all-destinations {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #4CAF50;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  white-space: nowrap;
  padding: 8px 15px;
  border: 1px solid #4CAF50;
  border-radius: 6px;
}

.view-all-destinations:hover {
  background-color: #f0f9f0;
  transform: translateY(-2px);
}

.view-all-destinations i {
  transition: transform 0.3s ease;
}

.view-all-destinations:hover i {
  transform: translateX(3px);
}

.section-tag {
  display: inline-block;
  color: #4CAF50;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.tours-header h2 {
  font-size: 2.2rem;
  color: #2c3e50;
  margin: 0 0 10px 0;
  font-weight: 700;
  line-height: 1.2;
}

.view-all-link {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.view-all-link:hover {
  color: #3d8b40;
  text-decoration: underline;
}

.tours-container {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 60px;
}

.tours-grid {
  display: flex;
  gap: 25px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 20px 0;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.tours-grid::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  border: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: none;
  outline: none;
}

.nav-arrow:hover {
  background: #f5f5f5;
  transform: translateY(-50%) scale(1.1);
}

.left-arrow {
  left: 0;
}

.right-arrow {
  right: 0;
}

.nav-arrow i {
  color: #333;
  font-size: 16px;
}

.tour-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 0 0 calc(33.333% - 17px);
  scroll-snap-align: start;
}

.tour-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}

.tour-image {
  height: 200px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.tour-tag {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: uppercase;
}

.tour-content {
  padding: 20px;
}

.tour-content h3 {
  margin: 0 0 5px 0;
  font-size: 1.4rem;
  color: #2c3e50;
  font-weight: 700;
}

.tour-subtitle {
  margin: 0 0 15px 0;
  color: #7f8c8d;
  font-size: 1rem;
}

.tour-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 15px 0 20px;
  gap: 5px;
}

.tour-starting {
  font-size: 0.9rem;
  color: #7f8c8d;
}

.tour-location {
  color: #7f8c8d;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 5px;
}

.tour-location i {
  color: #4CAF50;
  font-size: 0.9rem;
}

.tour-price {
  font-weight: 700;
  color: #2c3e50;
  font-size: 1.1rem;
}

.tour-button {
  display: inline-block;
  width: 100%;
  padding: 12px;
  background-color: #4CAF50;
  color: white;
  text-align: center;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tour-button:hover {
  background-color: #3d8b40;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.tour-button:hover {
  background-color: #3d8b40;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .tours-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .tours-section {
    padding: 60px 0;
  }
  
  .tours-grid {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 20px;
  }
  
  .tours-header {
    padding: 0 20px;
  }
  
  .tour-content h3 {
    font-size: 1.2rem;
  }
}

@media (max-width: 576px) {
  .tours-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
  
  .tours-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .tours-header h2 {
    font-size: 1.8rem;
  }
  
  .view-all-link {
    align-self: flex-start;
  }
}

/* Chat Icon */
.chat-icon {
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #4CAF50;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  transition: all 0.3s ease;
  border: none;
  outline: none;
}

.chat-icon:hover {
  transform: scale(1.1);
  background-color: #45a049;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}

/* Responsive Design */
@media (max-width: 992px) {
  .hero h1 {
    font-size: 3.5rem;
  }
  
  .subtitle {
    font-size: 1.8rem;
  }
  
  .search-container {
    max-width: 90%;
  }
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    font-size: 1.4rem;
    margin-bottom: 2rem;
  }
  
  .search-container {
    flex-direction: column;
    border-radius: 15px;
    padding: 15px;
    height: auto;
    max-width: 400px;
  }
  
  .search-field {
    padding: 8px 0;
    width: 100%;
  }
  
  .search-field:not(:last-child)::after {
    display: none;
  }
  
  .search-field:not(:last-child) {
    border-bottom: 1px solid #f0f0f0;
    margin-bottom: 5px;
    padding-bottom: 10px;
  }
  
  .search-button {
    width: 100%;
    border-radius: 30px;
    margin-top: 10px;
    height: 50px;
    border-radius: 25px;
  }
  
  .dropdown-menu {
    position: static;
    margin-top: 5px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
}

/* Custom scrollbar for dropdown */
.dropdown-menu::-webkit-scrollbar {
  width: 6px;
}

.dropdown-menu::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 0 8px 8px 0;
}

.dropdown-menu::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 4px;
}

.dropdown-menu::-webkit-scrollbar-thumb:hover {
  background: #aaa;
}
</style>

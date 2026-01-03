<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

// Slider functionality
const currentSlide = ref(0)
const isScrolled = ref(false)
let slideInterval
const totalSlides = 4 // Number of slides in the slider

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % totalSlides
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + totalSlides) % totalSlides
}

const goToSlide = (index) => {
  currentSlide.value = index
}

function handleScroll() {
  // small threshold so nav changes quickly as user scrolls
  isScrolled.value = window.scrollY > 60
}

onMounted(() => {
  // Auto-advance slides every 5 seconds
  slideInterval = setInterval(nextSlide, 5000)
  
  // Pause auto-advancement when hovering over the slider
  const slider = document.querySelector('.hero-slider')
  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval))
    slider.addEventListener('mouseleave', () => {
      slideInterval = setInterval(nextSlide, 5000)
    })
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  clearInterval(slideInterval)
  window.removeEventListener('scroll', handleScroll)
})

const sections = [
  {
    title: 'About Us',
    text: `
      <p>Since 2013, Sustainable Tourism has been creating meaningful travel experiences in Kenya—where adventure meets responsibility.</p>
      <p>We work with conservation-minded travellers who want authentic journeys that protect nature, respect local cultures, and support community livelihoods. Every experience we design balances environmental conservation, cultural preservation, and economic sustainability, ensuring tourism leaves a positive and lasting impact.</p>
    `,
    image: '/Lions (2).jpg'
  },
  {
    title: 'What We Do',
    text: `
      <ul>
        <li>Curate responsible travel experiences centred on wildlife protection, eco-friendly accommodation, and community engagement</li>
        <li>Promote sustainable travel through education and ethical tourism practices</li>
        <li>Design thoughtful tour packages that celebrate local cultures while preserving natural ecosystems</li>
      </ul>
    `,
    image: '/Karura Forest.jpg'
  }
]

const stats = [
  { label: 'Years of experience', value: '12+' },
  { label: 'Happy travellers', value: '8,500+' },
  { label: 'Local partners', value: '120+' },
  { label: 'Conservation projects', value: '34' }
]

// use emoji-based avatars instead of photos for team
const team = [
  { name: 'Amina W.', role: 'Founder & CEO', emoji: '👩🏽‍💼' },
  { name: 'David K.', role: 'Head of Operations', emoji: '🧑🏾‍🔧' },
  { name: 'Grace N.', role: 'Community Liaison', emoji: '🧕🏿' }
]

const gallery = [
  '/aberd.jpg',
  '/agritourism.jpg',
  '/Birds in Kenya.jpeg',
  '/meru.jpg',
  '/Ostriches.jpg',
  '/Ol Donyo sabuk.jpg'
]

// ...resources removed per user request
</script>

<template>
  <main class="about">

    <!-- HERO SECTION -->
    <section class="hero">
      <div class="hero-container">
        <!-- Left Side - Text Content -->
        <div class="hero-text">
          <h1>Discover Kenya's Natural Beauty</h1>
          <p>Experience the breathtaking landscapes, diverse wildlife, and rich cultural heritage of Kenya with our sustainable tourism experiences.</p>
          <div class="hero-cta">
            <router-link to="/tours" class="cta-button">Explore Tours</router-link>
            <a href="#" class="cta-button" style="background-color: green !important; color: white !important;">
  Start Planning Now
</a>

          </div>
          
          <div class="hero-features">
            <div class="feature">
              <i class="fas fa-mountain"></i>
              <span>Mountain Adventures</span>
            </div>
            <div class="feature">
              <i class="fas fa-paw"></i>
              <span>Wildlife Safaris</span>
            </div>
            <div class="feature">
              <i class="fas fa-umbrella-beach"></i>
              <span>Beach Getaways</span>
            </div>
            <div class="feature">
              <i class="fas fa-utensils"></i>
              <span>Cultural Experiences</span>
            </div>
          </div>
        </div>
        
        <!-- Right Side - Single Image Slider -->
        <div class="hero-image-slider">
          <div class="slider-container">
            <div class="slider-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
              <div class="slide">
                <img src="/Birds in Kenya.jpeg" alt="Bird Watching in Kenya" class="slider-image" />
                <div class="slide-caption">
                  <h3>Bird Watching</h3>
                  <p>Discover Kenya's diverse birdlife</p>
                </div>
              </div>
              <div class="slide">
                <img src="/Karura Forest1.jpg" alt="Karura Forest" class="slider-image" />
                <div class="slide-caption">
                  <h3>Karura Forest</h3>
                  <p>Explore Nairobi's urban forest</p>
                </div>
              </div>
              <div class="slide">
                <img src="/Elephant (2).jpg" alt="African Elephants" class="slider-image" />
                <div class="slide-caption">
                  <h3>Wildlife Safaris</h3>
                  <p>Witness elephants in their natural habitat</p>
                </div>
              </div>
              <div class="slide">
                <img src="/Lions (2).jpg" alt="Lions in the Wild" class="slider-image" />
                <div class="slide-caption">
                  <h3>Big Cats</h3>
                  <p>See Africa's majestic lions up close</p>
                </div>
              </div>
            </div>
            
            <!-- Slider Controls -->
            <button class="slider-nav prev" @click="prevSlide" aria-label="Previous slide">
              <i class="fas fa-chevron-left"></i>
            </button>
            <button class="slider-nav next" @click="nextSlide" aria-label="Next slide">
              <i class="fas fa-chevron-right"></i>
            </button>
            
            <!-- Slider Dots -->
            <div class="slider-dots">
              <button 
                v-for="(slide, index) in 4" 
                :key="index" 
                :class="{ active: currentSlide === index }"
                @click="goToSlide(index)"
                :aria-label="`Go to slide ${index + 1}`"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Scroll indicator (if needed) -->
    <div class="scroll-indicator">
      <span>Scroll to explore</span>
      <div class="mouse">
        <div class="wheel"></div>
      </div>
    </div>

    <!-- resources removed -->

    <!-- WHO WE ARE SECTION -->
    <section class="about-experts">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">About Us</span>
          <h2 class="section-title">We are the African Travel Experts</h2>
          <div class="section-divider">
            <span></span>
            <i class="fas fa-leaf"></i>
            <span></span>
          </div>
          <p class="section-subtitle">Crafting Unforgettable Kenyan Adventures Since 2013</p>
        </div>

        <div class="expertise-grid">
          <div class="expertise-content">
            <div class="expertise-text">
              <p>At Sustainable Tourism Kenya, we're passionate about showcasing the breathtaking beauty and rich cultural heritage of Kenya while preserving its natural wonders for future generations. Our team of local experts brings decades of combined experience in creating authentic, responsible travel experiences.</p>
              
              <div class="mission-statement">
                <div class="mission-icon">
                  <i class="fas fa-bullseye"></i>
                </div>
                <div>
                  <h3>Our Mission</h3>
                  <p>To provide transformative travel experiences that support local communities, protect wildlife, and promote sustainable tourism practices across Kenya.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="expertise-image">
            <div class="image-container">
              <img src="/Jumbos-in-Amboseli.jpg" alt="Kenyan Elephants" class="main-image" />
            </div>
            <div class="image-caption">
              <i class="fas fa-map-marker-alt"></i>
              <span>Amboseli National Park, Kenya</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- WHAT WE DO SECTION -->
    <section class="what-we-do">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Our Services</span>
          <h2 class="section-title">What We Do</h2>
          <div class="section-divider">
            <span></span>
            <i class="fas fa-leaf"></i>
            <span></span>
          </div>
          <p class="section-subtitle">Tailored Experiences for the Conscious Traveler</p>
        </div>

        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-safari"></i>
            </div>
            <h3>Wildlife Safaris</h3>
            <p>Experience Kenya's legendary wildlife with our eco-conscious safari adventures. From the Great Migration to Big Five sightings, we ensure minimal environmental impact.</p>
            <a href="#" class="service-link">Explore Safaris <i class="fas fa-arrow-right"></i></a>
          </div>

          <div class="service-card featured">
            <div class="service-icon">
              <i class="fas fa-mountain"></i>
            </div>
            <h3>Adventure Tours</h3>
            <p>Hike Mount Kenya, bike through the Great Rift Valley, or hot air balloon over the Maasai Mara. Adventure awaits with our responsible tour packages.</p>
            <a href="#" class="service-link">View Adventures <i class="fas fa-arrow-right"></i></a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-hands-helping"></i>
            </div>
            <h3>Community Tourism</h3>
            <p>Connect with local communities through authentic cultural exchanges that directly benefit the people of Kenya while preserving their traditions.</p>
            <a href="#" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-tree"></i>
            </div>
            <h3>Conservation Programs</h3>
            <p>Participate in wildlife conservation efforts and contribute to protecting Kenya's incredible biodiversity through our responsible tourism initiatives.</p>
            <a href="#" class="service-link">Get Involved <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="stats-section" style="background-color: #f9f9f9; padding: 80px 0;">
      <div class="container" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
        <div class="stats-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; text-align: center;">
          <div class="stat-item" style="padding: 30px; background: white; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <div class="stat-number" style="font-size: 36px; font-weight: 700; color: #4CAF50; margin-bottom: 10px;">12+</div>
            <div class="stat-label" style="font-size: 16px; color: #666;">Years Experience</div>
          </div>
          <div class="stat-item" style="padding: 30px; background: white; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <div class="stat-number" style="font-size: 36px; font-weight: 700; color: #4CAF50; margin-bottom: 10px;">8,500+</div>
            <div class="stat-label" style="font-size: 16px; color: #666;">Happy Travelers</div>
          </div>
          <div class="stat-item" style="padding: 30px; background: white; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <div class="stat-number" style="font-size: 36px; font-weight: 700; color: #4CAF50; margin-bottom: 10px;">97%</div>
            <div class="stat-label" style="font-size: 16px; color: #666;">Satisfaction Rate</div>
          </div>
          <div class="stat-item" style="padding: 30px; background: white; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <div class="stat-number" style="font-size: 36px; font-weight: 700; color: #4CAF50; margin-bottom: 10px;">24/7</div>
            <div class="stat-label" style="font-size: 16px; color: #666;">Support</div>
          </div>
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US SECTION -->
    <section class="why-choose-us" style="padding: 80px 0; background-color: #fff;">
      <div class="container" style="max-width: 800px; margin: 0 auto; padding: 0 20px;">
        <div class="section-header" style="text-align: center; margin-bottom: 40px;">
          <span class="section-tag" style="display: inline-block; background: #4CAF50; color: white; padding: 5px 15px; border-radius: 20px; font-size: 14px; font-weight: 600; letter-spacing: 1px; margin-bottom: 15px;">Why Choose Us</span>
          <h2 class="section-title" style="font-size: 32px; margin: 15px 0; color: #333; line-height: 1.3;">Experience the Difference</h2>
          <div class="section-divider" style="display: flex; align-items: center; justify-content: center; margin: 20px 0;">
            <span style="display: inline-block; width: 40px; height: 2px; background: #4CAF50;"></span>
            <i class="fas fa-leaf" style="margin: 0 12px; color: #4CAF50; font-size: 18px;"></i>
            <span style="display: inline-block; width: 40px; height: 2px; background: #4CAF50;"></span>
          </div>
        </div>

        <div class="text-content" style="text-align: center;">
          <p style="font-size: 17px; line-height: 1.7; color: #555; margin-bottom: 20px;">
            Sustainable Tourism Kenya offers exceptional travel experiences with expert local guides who bring Kenya's landscapes and culture to life.
          </p>
          <p style="font-size: 17px; line-height: 1.7; color: #555; margin-bottom: 20px;">
            We specialize in personalized itineraries that showcase Kenya's best, from Maasai Mara's savannas to the Swahili Coast's pristine beaches.
          </p>
          <p style="font-size: 17px; line-height: 1.7; color: #555;">
            Committed to sustainable tourism, we support local communities and conservation while ensuring unforgettable adventures for our guests.
          </p>
        </div>
      </div>
    </section>


    <!-- CTA Section with Background -->
    <section class="cta-with-bg">
      <div class="cta-overlay"></div>
      <div class="cta-content">
        <h2>Ready to plan your trip?</h2>
        <a href="#" class="cta-button">Request a proposal</a>
      </div>
    </section>

    <!-- Modern Footer -->
    <footer class="modern-footer">
      <div class="footer-container">
        <!-- Company Info -->
        <div class="footer-section">
          <h3 class="footer-logo">Sustainable Tourism</h3>
          <p class="footer-tagline">Creating unforgettable Kenyan experiences with a positive impact on communities and wildlife.</p>
          <div class="social-links">
            <a href="#" class="social-icon" aria-label="Instagram">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" class="social-icon" aria-label="Facebook">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" class="social-icon" aria-label="WhatsApp">
              <i class="fab fa-whatsapp"></i>
            </a>
            <a href="#" class="social-icon" aria-label="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-section">
          <h4 class="footer-heading">Quick Links</h4>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">About Us</router-link></li>
            <li><router-link to="/itineraries">Itineraries</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section">
          <h4 class="footer-heading">Contact Us</h4>
          <div class="contact-info">
            <p><i class="fas fa-envelope"></i> info@sustainabletourism.com</p>
            <p><i class="fas fa-phone"></i> +254 700 000000</p>
            <p><i class="fas fa-map-marker-alt"></i> Nairobi, Kenya</p>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="footer-section">
          <h4 class="footer-heading">Newsletter</h4>
          <p>Subscribe for travel tips and exclusive offers</p>
          <form class="newsletter-form">
            <input type="email" placeholder="Your email address" required>
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <!-- Copyright -->
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; {{ new Date().getFullYear() }} Sustainable Tourism. All rights reserved.</p>
          <div class="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  </main>
</template>

  <style scoped>
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');
  
  /* CTA Section with Background */
  .cta-with-bg {
    position: relative;
    padding: 100px 20px;
    text-align: center;
    background-image: url('/Birds in Kenya.jpeg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    color: white;
    overflow: hidden;
  }

  .cta-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1;
  }

  .cta-content {
    position: relative;
    z-index: 2;
    max-width: 1200px;
    margin: 0 auto;
  }

  .cta-with-bg h2 {
    color: white;
    font-size: 36px;
    margin-bottom: 30px;
    font-weight: 400;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .cta-button {
    display: inline-block;
    background-color: transparent;
    color: white;
    text-decoration: none;
    padding: 12px 40px;
    border: 2px solid white;
    border-radius: 30px;
    font-size: 16px;
    font-weight: 500;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .cta-button:hover {
    background-color: white;
    color: #2d3748;
    transform: translateY(-2px);
  }

  .cta-button:hover {
    background-color: #3e8e41;
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    .cta-with-bg {
      padding: 80px 20px;
    }
    
    .cta-with-bg h2 {
      font-size: 28px;
      padding: 0 20px;
    }
    
    .cta-button {
      padding: 10px 30px;
      font-size: 14px;
    }
  }

  /* Modern Why Choose Us Section */
  .modern-why-choose {
    padding: 100px 0;
    background-color: #f9fafb;
  }

  .modern-why-choose .section-header {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 60px;
  }

  .modern-why-choose .section-tag {
    display: inline-block;
    background: #e8f5e9;
    color: #2e7d32;
    padding: 8px 20px;
    border-radius: 30px;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 15px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .modern-why-choose .section-title {
    color: #1a365d;
    font-size: 36px;
    margin-bottom: 15px;
    font-weight: 700;
  }

  .modern-why-choose .section-subtitle {
    color: #4a5568;
    font-size: 18px;
    margin: 0;
  }

  .feature-showcase {
    max-width: 1200px;
    margin: 0 auto 60px;
  }

  .feature-content {
    display: flex;
    align-items: center;
    margin-bottom: 80px;
    gap: 60px;
  }

  .feature-content.reverse {
    flex-direction: row-reverse;
  }

  .feature-text {
    flex: 1;
    position: relative;
    padding: 30px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  }

  .feature-number {
    position: absolute;
    top: -25px;
    left: 30px;
    font-size: 40px;
    font-weight: 800;
    color: rgba(46, 125, 50, 0.1);
    line-height: 1;
  }

  .feature-content h3 {
    color: #1a365d;
    font-size: 24px;
    margin: 10px 0 20px;
    position: relative;
    padding-left: 15px;
  }

  .feature-content h3:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: #4caf50;
    border-radius: 2px;
  }

  .feature-content p {
    color: #4a5568;
    line-height: 1.7;
    margin-bottom: 20px;
    font-size: 16px;
  }

  .feature-list {
    list-style: none;
    padding: 0;
    margin: 25px 0 0;
  }

  .feature-list li {
    margin-bottom: 12px;
    color: #4a5568;
    display: flex;
    align-items: center;
  }

  .feature-list i {
    color: #4caf50;
    margin-right: 10px;
    font-size: 14px;
  }

  .feature-image {
    flex: 1;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .feature-image:hover {
    transform: translateY(-5px);
  }

  .feature-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }

  .feature-image:hover .feature-img {
    transform: scale(1.05);
  }

  .statistics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 30px;
    max-width: 1000px;
    margin: 0 auto;
    text-align: center;
  }

  .stat-item {
    padding: 30px 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .stat-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  }

  .stat-number {
    font-size: 36px;
    font-weight: 700;
    color: #4caf50;
    margin-bottom: 10px;
    line-height: 1;
  }

  .stat-label {
    color: #4a5568;
    font-size: 16px;
    font-weight: 500;
  }

  /* Responsive Styles */
  @media (max-width: 992px) {
    .feature-content {
      flex-direction: column;
      gap: 30px;
      margin-bottom: 60px;
    }

    .feature-content.reverse {
      flex-direction: column;
    }

    .feature-text, 
    .feature-image {
      width: 100%;
    }

    .feature-image {
      max-width: 600px;
      margin: 0 auto;
    }
  }

  @media (max-width: 768px) {
    .modern-why-choose .section-title {
      font-size: 30px;
    }

    .statistics-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .stat-number {
      font-size: 28px;
    }
  }

  @media (max-width: 480px) {
    .statistics-grid {
      grid-template-columns: 1fr;
    }
  }

  /* Modern Footer Styles */
  .modern-footer {
    background-color: #0a192f;
    color: #fff;
    padding: 70px 0 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  
  .footer-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 40px;
  }
  
  .footer-section {
    margin-bottom: 30px;
  }
  
  .footer-logo {
    font-size: 24px;
    font-weight: 700;
    color: #4CAF50;
    margin-bottom: 15px;
  }
  
  .footer-tagline {
    color: #a8b2d1;
    line-height: 1.6;
    margin-bottom: 20px;
  }
  
  .social-links {
    display: flex;
    gap: 15px;
  }
  
  .social-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
    transition: all 0.3s ease;
  }
  
  .social-icon:hover {
    background: #4CAF50;
    transform: translateY(-3px);
  }
  
  .footer-heading {
    color: #fff;
    font-size: 18px;
    margin-bottom: 20px;
    position: relative;
    padding-bottom: 10px;
  }
  
  .footer-heading:after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 40px;
    height: 2px;
    background: #4CAF50;
  }
  
  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  .footer-links li {
    margin-bottom: 10px;
  }
  
  .footer-links a {
    color: #a8b2d1;
    text-decoration: none;
    transition: color 0.3s ease;
  }
  
  .footer-links a:hover {
    color: #4CAF50;
    padding-left: 5px;
  }
  
  .contact-info p {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    color: #a8b2d1;
  }
  
  .contact-info i {
    margin-right: 10px;
    color: #4CAF50;
    width: 20px;
    text-align: center;
  }
  
  .newsletter-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .newsletter-form input {
    padding: 12px 15px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
    border-radius: 4px;
    outline: none;
  }
  
  .newsletter-form input::placeholder {
    color: #a8b2d1;
  }
  
  .newsletter-form button {
    background: #4CAF50;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.3s ease;
  }
  
  .newsletter-form button:hover {
    background: #3e8e41;
  }
  
  .footer-bottom {
    background: #081225;
    padding: 20px 0;
    margin-top: 50px;
  }
  
  .footer-bottom .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
  }
  
  .footer-bottom p {
    margin: 0;
    color: #a8b2d1;
    font-size: 14px;
  }
  
  .legal-links {
    display: flex;
    gap: 20px;
  }
  
  .legal-links a {
    color: #a8b2d1;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.3s ease;
  }
  
  .legal-links a:hover {
    color: #4CAF50;
  }
  
  /* Hero Section Styles */
  .hero {
    min-height: auto;
    display: flex;
    align-items: center;
    padding: 40px 0 50px;
    background-color: #f8f9fa;
    margin-top: 120px; /* Increased space for fixed header */
    padding-top: 20px; /* Added top padding */
  }
  
  .hero-container {
    display: flex;
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
    gap: 40px;
    align-items: center;
  }
  
  .hero-text {
    flex: 1;
    padding-right: 20px;
  }
  
  .hero h1 {
    font-size: 2.2rem;
    color: #1a3f1a;
    margin: 0 0 0.5rem 0;
    line-height: 1.1;
  }
  
  .hero p {
    font-size: 0.95rem;
    color: #555;
    margin: 0 0 0.8rem 0;
    line-height: 1.4;
  }
  
  .hero-cta {
    display: flex;
    gap: 10px;
    margin: 1rem 0;
  }
  
  .cta-button {
    display: inline-block;
    padding: 15px 30px;
    border-radius: 50px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
  }
  
  .cta-button:first-child {
    background: white;
    color: #4CAF50;
    border: 2px solid #4CAF50;
    position: relative;
    z-index: 1;
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  
  .cta-button:first-child:hover {
    background: white;
    color: #4CAF50;
  }
  
  .cta-button.secondary {
    background: #4CAF50;
    color: white;
    border: none;
  }
  
  .cta-button.secondary:hover {
    background: #4CAF50;
  }
  
  .hero-features {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin: 0.8rem 0 0 0;
  }
  
  .feature {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: white;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    transition: all 0.2s ease;
  }
  
  .feature:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  }
  
  .feature i {
    width: 40px;
    height: 40px;
    background: rgba(76, 175, 80, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4CAF50;
    font-size: 1.2rem;
  }
  
  .feature span {
    font-weight: 600;
    color: #333;
  }
  
  /* Image Slider */
  .hero-image-slider {
    flex: 1;
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
    height: 60vh;
    max-height: 550px;
  }
  
  .slider-container {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  
  .slider-track {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    transition: transform 0.5s ease;
  }
  
  .slide {
    position: relative;
    min-width: 100%;
    height: 100%;
  }
  
  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .slide-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    padding: 20px;
    text-align: center;
  }
  
  .slide-caption h3 {
    margin: 0 0 8px 0;
    font-size: 1.5rem;
  }
  
  .slide-caption p {
    margin: 0;
    font-size: 1rem;
    opacity: 0.9;
  }
  
  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .slider-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 50px;
    height: 50px;
    background: rgba(255,255,255,0.9);
    border: none;
    border-radius: 50%;
    color: #4CAF50;
    font-size: 1.2rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transition: all 0.3s ease;
    z-index: 10;
  }
  
  .slider-nav:hover {
    background: #4CAF50;
    color: white;
  }
  
  .slider-nav.prev {
    left: 20px;
  }
  
  .slider-nav.next {
    right: 20px;
  }
  
  .slider-dots {
    position: absolute;
    bottom: 20px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 10px;
    z-index: 10;
  }
  
  .slider-dots button {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid white;
    background: transparent;
    padding: 0;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .slider-dots button.active {
    background: white;
    transform: scale(1.2);
  }
  
  @media (max-width: 1024px) {
    .hero {
      padding: 30px 0;
      margin-top: 0;
    }
    
    .hero-container {
      flex-direction: column;
      text-align: center;
      padding: 0 20px;
      gap: 30px;
    }
    
    .hero-text {
      max-width: 100%;
      padding-right: 0;
    }
    
    .hero-cta {
      justify-content: center;
    }
    
    .hero-features {
      grid-template-columns: 1fr;
      max-width: 500px;
      margin: 30px auto 0;
    }
    
    .hero-image-slider {
      width: 100%;
      max-width: 500px;
      margin: 20px auto 0;
      height: 50vh;
    }
  }
  
  @media (max-width: 768px) {
    .hero h1 {
      font-size: 2.2rem;
      margin-bottom: 0.8rem;
    }
    
    .hero p {
      font-size: 1.1rem;
    }
    
    .hero-cta {
      flex-direction: column;
      gap: 15px;
    }
    
    .cta-button {
      width: 100%;
      text-align: center;
    }
  }
  
  .hero-slider {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  
  .slides-container {
    display: flex;
    height: 100%;
    transition: transform 0.6s ease-in-out;
  }
  
  .slide {
    position: relative;
    min-width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .split-slide {
    display: flex;
    width: 100%;
    height: 70vh;
  }
  
  .split-image {
    position: relative;
    width: 50%;
    height: 100%;
    overflow: hidden;
  }
  
  .split-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  .split-image:hover img {
    transform: scale(1.05);
  }
  
  .split-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%);
  }
  
  .split-caption {
    position: absolute;
    bottom: 30px;
    left: 0;
    right: 0;
    padding: 0 30px;
    color: white;
    text-align: center;
    z-index: 2;
  }
  
  .split-caption h3 {
    font-size: 1.5rem;
    margin-bottom: 5px;
    text-shadow: 0 2px 5px rgba(0,0,0,0.5);
  }
  
  .split-caption p {
    margin: 0;
    font-size: 1rem;
    opacity: 0.9;
    text-shadow: 0 1px 3px rgba(0,0,0,0.5);
  }
  
  .slide-image {
    position: absolute;
    width: 100%;
    height: 100%;
  }
  
  .slide-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .slide-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7));
  }
  
  .slide-content {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
    text-align: center;
    background: #fff;
    z-index: 2;
  }
  
  .slider-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 50px;
    height: 50px;
    background: rgba(255, 255, 255, 0.2);
    border: none;
    border-radius: 50%;
    color: white;
    font-size: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    z-index: 10;
  }
  
  .slider-arrow:hover {
    background: rgba(76, 175, 80, 0.8);
  }
  
  .slider-arrow.prev {
    left: 20px;
  }
  
  .slider-arrow.next {
    right: 20px;
  }
  
  .slider-pagination {
    position: absolute;
    bottom: 30px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 10px;
    z-index: 10;
  }
  
  .pagination-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid white;
    background: transparent;
    padding: 0;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .pagination-dot:hover,
  .pagination-dot.active {
    background: white;
    transform: scale(1.2);
  }
  
  .pagination-dot.active {
    background: #4CAF50;
    border-color: #4CAF50;
  }
  
  .hero-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
  
  .hero-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
  
  .hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.3) 0%,
      rgba(0, 0, 0, 0.7) 100%
    );
  }
  
  .hero-content {
    max-width: 1200px;
    padding: 0 20px;
    margin: 0 auto;
    position: relative;
    z-index: 2;
  }
  
  .hero-title {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    animation: fadeInUp 0.8s ease-out;
  }
  
  .hero-subtitle {
    font-size: 1.5rem;
    max-width: 700px;
    margin: 0 auto 2.5rem;
    font-weight: 400;
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
    animation: fadeInUp 0.8s ease-out 0.2s both;
  }
  
  .hero-cta {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    animation: fadeInUp 0.8s ease-out 0.4s both;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .cta-button {
    display: inline-block;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.9rem;
  }
  
  .cta-button:first-child {
    background: #4CAF50;
    color: white;
    border: 2px solid #4CAF50;
  }
  
  .cta-button:first-child:hover {
    background: #3e8e41;
    border-color: #3e8e41;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  .cta-button.secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
  }
  
  .cta-button.secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }
  
  .hero-features {
    display: flex;
    justify-content: center;
    gap: 3rem;
    margin-top: 4rem;
    flex-wrap: wrap;
  }
  
  .feature {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(5px);
    padding: 0.75rem 1.5rem;
    border-radius: 50px;
    transition: all 0.3s ease;
  }
  
  .feature:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-3px);
  }
  
  .feature-icon {
    font-size: 1.5rem;
  }
  
  .feature-text {
    font-weight: 500;
    font-size: 0.95rem;
  }
  
  .scroll-indicator {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    color: white;
    font-size: 0.85rem;
    opacity: 0.8;
    animation: bounce 2s infinite;
  }
  
  .mouse {
    width: 30px;
    height: 50px;
    border: 2px solid white;
    border-radius: 20px;
    display: flex;
    justify-content: center;
    padding-top: 8px;
    margin-top: 10px;
  }
  
  .wheel {
    width: 4px;
    height: 8px;
    background-color: white;
    border-radius: 2px;
    animation: scroll 2s infinite;
  }
  
  @keyframes scroll {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(15px); opacity: 0; }
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
    40% { transform: translateY(-10px) translateX(-50%); }
    60% { transform: translateY(-5px) translateX(-50%); }
  }
  
  @media (max-width: 768px) {
    .footer-container {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    
    .footer-bottom .container {
      flex-direction: column;
      text-align: center;
    }
    
    .legal-links {
      margin-top: 10px;
    }
    
    .hero-title {
      font-size: 2.5rem;
    }
    
    .hero-subtitle {
      font-size: 1.2rem;
    }
    
    .hero-cta {
      flex-direction: column;
      gap: 1rem;
    }
    
    .hero-features {
      gap: 1rem;
      padding: 0 1rem;
    }
  }
/* About Experts Section */
.about-experts {
  padding: 100px 0;
  background-color: #fff;
  position: relative;
  overflow: hidden;
}

.about-experts .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
  position: relative;
}

.section-tag {
  display: inline-block;
  background: rgba(76, 175, 80, 0.1);
  color: #4CAF50;
  padding: 8px 20px;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 15px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.section-title {
  font-size: 2.5rem;
  color: #1a3f1a;
  margin-bottom: 20px;
  font-weight: 700;
  position: relative;
  display: inline-block;
}

.section-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
}

.section-divider span {
  width: 50px;
  height: 2px;
  background: #4CAF50;
  margin: 0 10px;
}

.section-divider i {
  color: #4CAF50;
  font-size: 1.2rem;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #666;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.expertise-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.expertise-content {
  padding-right: 30px;
}

.expertise-text {
  color: #555;
  line-height: 1.8;
  margin-bottom: 30px;
}

.expertise-text p {
  margin-bottom: 25px;
  font-size: 1.1rem;
}

.mission-statement {
  background: #f9f9f9;
  border-left: 4px solid #4CAF50;
  padding: 20px 25px;
  margin: 30px 0;
  border-radius: 0 8px 8px 0;
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.mission-icon {
  background: #4CAF50;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 5px;
}

.mission-statement h3 {
  color: #1a3f1a;
  margin-bottom: 10px;
  font-size: 1.3rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 40px;
}

.stat-item {
  text-align: center;
  padding: 20px 10px;
  background: #f5f9f5;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #4CAF50;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.9rem;
  color: #666;
  font-weight: 500;
}

.expertise-image {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.image-container {
  position: relative;
  padding-top: 66.67%; /* 3:2 aspect ratio */
  overflow: hidden;
}

.main-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
  cursor: pointer;
}

.image-container:hover .image-overlay {
  opacity: 1;
}

.image-container:hover .main-image {
  transform: scale(1.05);
}

.social-icons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  height: 100%;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: white;
  font-size: 18px;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-icon:hover {
  background: #4CAF50;
  transform: translateY(-3px);
}

.social-icon i {
  transition: all 0.3s ease;
}

.image-overlay:hover .overlay-content i {
  transform: scale(1.2);
}

.image-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 12px 20px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.image-caption i {
  color: #4CAF50;
}

/* What We Do Section */
.what-we-do {
  padding: 100px 0;
  background: #f9f9f9;
  position: relative;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  margin-top: 50px;
}

.service-card {
  background: white;
  border-radius: 12px;
  padding: 40px 25px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  border: 1px solid #eee;
}

.service-card.featured {
  border: 2px solid #4CAF50;
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(76, 175, 80, 0.15);
}

.service-card.featured .service-icon {
  background: #4CAF50;
  color: white;
}

.service-icon {
  width: 80px;
  height: 80px;
  background: rgba(76, 175, 80, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
  font-size: 2rem;
  color: #4CAF50;
  transition: all 0.3s ease;
}

.service-card h3 {
  font-size: 1.4rem;
  color: #1a3f1a;
  margin-bottom: 15px;
  font-weight: 600;
}

.service-card p {
  color: #666;
  line-height: 1.7;
  margin-bottom: 20px;
  font-size: 0.95rem;
}

.service-link {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  transition: all 0.3s ease;
  position: relative;
  padding-bottom: 2px;
}

.service-link:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #4CAF50;
  transition: width 0.3s ease;
}

.service-link:hover:after {
  width: 100%;
}

.service-link i {
  margin-left: 8px;
  transition: transform 0.3s ease;
}

.service-link:hover i {
  transform: translateX(5px);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .expertise-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .expertise-content {
    padding-right: 0;
  }
  
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .about-experts, .what-we-do {
    padding: 60px 0;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .section-subtitle {
    font-size: 1rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 0 auto;
  }
  
  .service-card {
    padding: 30px 20px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .mission-statement {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* Why Book With Us Section */
.why-book {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9f5e9 100%);
  color: #333;
  padding: 100px 20px;
  position: relative;
  overflow: hidden;
}

.why-book .container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-title {
  font-size: 2.5rem;
  color: #1a3f1a;
  margin-bottom: 15px;
  font-weight: 700;
  position: relative;
  display: inline-block;
}

.section-title:after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background: #4CAF50;
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #555;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-top: 30px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  padding: 0 20px;
  width: 100%;
  box-sizing: border-box;
}

.benefit-card {
  width: 100%;
  box-sizing: border-box;
}

.benefit-card {
  background: white;
  border-radius: 12px;
  padding: 40px 30px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.benefit-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
}

.benefit-card.featured {
  border: 2px solid #4CAF50;
  position: relative;
  overflow: hidden;
}

.featured-badge {
  position: absolute;
  top: 15px;
  right: -30px;
  background: #4CAF50;
  color: white;
  padding: 5px 30px;
  transform: rotate(45deg);
  font-size: 0.8rem;
  font-weight: 600;
  width: 150px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.benefit-icon-wrapper {
  width: 80px;
  height: 80px;
  background: rgba(76, 175, 80, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
  transition: all 0.3s ease;
}

.benefit-card:hover .benefit-icon-wrapper {
  transform: scale(1.1);
  background: #4CAF50;
}

.benefit-icon {
  font-size: 1.8rem;
  color: #4CAF50;
  transition: all 0.3s ease;
}

.benefit-card:hover .benefit-icon {
  color: white;
}

.benefit-title {
  font-size: 1.4rem;
  color: #1a3f1a;
  margin-bottom: 15px;
  font-weight: 600;
}

.benefit-text {
  color: #666;
  line-height: 1.7;
  margin-bottom: 20px;
  font-size: 1rem;
}

.benefit-cta {
  margin-top: 20px;
}

.learn-more {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  transition: all 0.3s ease;
}

.learn-more i {
  margin-left: 8px;
  transition: transform 0.3s ease;
}

.learn-more:hover {
  color: #3e8e41;
}

.learn-more:hover i {
  transform: translateX(5px);
}

.trust-badges {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px dashed #ddd;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #4CAF50;
  font-weight: 500;
}

.trust-item i {
  font-size: 1.2rem;
}

/* Responsive Design */
@media (max-width: 1400px) {
  .benefits-grid {
    grid-template-columns: repeat(4, 1fr);
    max-width: 100%;
    padding: 0 40px;
  }
}

@media (max-width: 1200px) {
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
    max-width: 1000px;
  }
}

@media (max-width: 992px) {
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
    max-width: 800px;
  }
}

@media (max-width: 768px) {
  .benefits-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
    padding: 0 20px;
  }
  
  .benefit-card {
    width: 100%;
    margin: 0 auto 20px;
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .why-book {
    padding: 60px 15px;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .section-subtitle {
    font-size: 1rem;
  }
  
  .trust-badges {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .benefits-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
}
</style>

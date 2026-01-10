<script setup>
import { reactive, ref } from 'vue'
import { Phone, Mail } from 'lucide-vue-next'

const formData = reactive({
  name: '',
  budget: 'Mid-Range',
  destination: '',
  message: ''
})

const isSubmitting = ref(false)

const handleSubmit = () => {
  isSubmitting.value = true

  const text = `Hi, I'm ${formData.name}. I'm planning a ${formData.budget} trip to ${
    formData.destination || 'Kenya'
  }. ${formData.message}`

  setTimeout(() => {
    window.open(
      `https://wa.me/254700000000?text=${encodeURIComponent(text)}`,
      '_blank'
    )
    isSubmitting.value = false
  }, 400)
}
</script>

<template>
  <!-- ROOT ISOLATION WRAPPER -->
  <section class="contact-root">
    <div class="contact-container">
      <div class="contact-grid">

        <!-- LEFT SIDE -->
        <div class="contact-left">
          <span class="contact-eyebrow">Get in Touch</span>

          <h1 class="contact-title">
            Memories won’t make<br />themselves.
          </h1>

          <p class="contact-description">
            Let us help you craft the perfect sustainable safari. Chat with our experts directly.
          </p>

          <div class="contact-cards">
            <div class="contact-card">
              <div class="contact-icon">
                <Phone />
              </div>
              <div>
                <span>WhatsApp / Call</span>
                <strong>+254 798 660 259</strong>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">
                <Mail />
              </div>
              <div>
                <span>Email</span>
                <strong>hello@sustainabletourism.co.ke</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT FORM -->
        <div class="contact-form-card">
          <h3>Plan Your Trip</h3>

          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label>Your Name</label>
              <input v-model="formData.name" required placeholder="Isaac Rob" />
            </div>

            <div class="form-group">
              <label>Budget Tier</label>
              <select v-model="formData.budget">
                <option>Budget Saver</option>
                <option>Mid-Range</option>
                <option>Luxury</option>
              </select>
            </div>

            <div class="form-group">
              <label>Preferred Destination</label>
              <input v-model="formData.destination" placeholder="e.g., Masai Mara" />
            </div>

            <div class="form-group">
              <label>Message (Optional)</label>
              <textarea
                v-model="formData.message"
                rows="4"
                placeholder="Tell us about yourself..."
              />
            </div>

            <button type="submit" :disabled="isSubmitting">
              {{ isSubmitting ? 'Opening WhatsApp…' : 'Start Chat on WhatsApp' }}
            </button>

            <p class="form-note">
              By clicking above, you’ll be redirected to WhatsApp to speak with an agent.
            </p>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------------- ROOT HARD RESET ---------------- */
.contact-root {
  isolation: isolate;
  background: #ffffff !important;
  color: #111827 !important;
  padding: 5rem 0;
}

/* ---------------- LAYOUT ---------------- */
.contact-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 5rem;
}

@media (min-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}

/* ---------------- LEFT ---------------- */
.contact-eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.15em;
  font-weight: 700;
  font-size: 0.75rem;
  color: #16a34a !important;
}

.contact-title {
  font-family: serif;
  font-size: 3rem;
  font-weight: 700;
  margin: 1rem 0;
  color: #111827 !important;
}

.contact-description {
  font-size: 1.1rem;
  color: #4b5563 !important;
  max-width: 520px;
}

/* ---------------- CONTACT CARDS ---------------- */
.contact-cards {
  margin-top: 2.5rem;
  display: grid;
  gap: 1rem;
}

.contact-card {
  display: flex;
  gap: 1rem;
  background: #ffffff !important;
  border-radius: 1rem;
  padding: 1.25rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 10px 20px rgba(0,0,0,0.04);
}

.contact-card span {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: #6b7280 !important;
  font-weight: 700;
}

.contact-card strong {
  display: block;
  font-size: 1rem;
  color: #111827 !important;
}

.contact-icon {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: #dcfce7;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #16a34a;
}

/* ---------------- FORM CARD ---------------- */
.contact-form-card {
  background: #ffffff !important;
  border-radius: 2rem;
  padding: 3rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 25px 50px rgba(0,0,0,0.08);
}

.contact-form-card h3 {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #111827 !important;
}

/* ---------------- FORM ---------------- */
.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
  color: #374151 !important;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  border: 1px solid #d1d5db !important;
  background: #ffffff !important;
  color: #111827 !important;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #22c55e !important;
  box-shadow: 0 0 0 3px rgba(34,197,94,0.2);
}

/* ---------------- BUTTON ---------------- */
button[type="submit"] {
  width: 100%;
  padding: 1rem;
  border-radius: 999px;
  border: none;
  font-weight: 700;
  background: #16a34a !important;
  color: #ffffff !important;
  cursor: pointer;
  transition: all 0.25s ease;
}

button[type="submit"]:hover {
  background: #15803d !important;
  transform: translateY(-1px);
  box-shadow: 0 12px 24px rgba(22,163,74,0.35);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ---------------- FOOTNOTE ---------------- */
.form-note {
  margin-top: 0.75rem;
  font-size: 0.75rem;
  text-align: center;
  color: #9ca3af !important;
}
</style>

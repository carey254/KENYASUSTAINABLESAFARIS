<template>
  <main class="resources">
    <section class="resources-hero">
      <h1>Useful information</h1>
      <p class="lead">Explore why travellers choose us and important policies.</p>
    </section>

    <section class="resource-grid">
      <a class="tile" href="/why-book">
        <img src="/Jumbos-in-Amboseli.jpg" alt="Why Book with Us" />
        <div class="tile-title">Why Book with Us?</div>
      </a>

      <a class="tile" href="/sustainable-tourism">
        <img src="/agritourism.jpg" alt="Sustainable Tourism" />
        <div class="tile-title">Sustainable Tourism</div>
      </a>

      <a class="tile" href="/team">
        <img src="/Lions%20(2).jpg" alt="Meet the Team" />
        <div class="tile-title">Meet the Team</div>
      </a>

      <a class="tile" href="/terms">
        <img src="/Ol%20Donyo%20sabuk.jpg" alt="Terms & Conditions" />
        <div class="tile-title">Terms & Conditions</div>
      </a>

      <a class="tile" href="/privacy">
        <img src="/Birds%20in%20Kenya.jpeg" alt="Privacy Policy" />
        <div class="tile-title">Privacy Policy</div>
      </a>
    </section>
  </main>
</template>

<script setup>
// simple static page — images are served from frontend/public
</script>

<style scoped>
.resources-hero{max-width:900px;margin:36px auto;text-align:center}
.resources-hero h1{font-size:2.6rem;margin-bottom:6px}
.resources-hero .lead{color:#555;margin-bottom:18px}

.resource-grid{max-width:1200px;margin:24px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;padding:0 20px}
.tile{position:relative;overflow:hidden;border-radius:8px;display:block;text-decoration:none;color:inherit}
.tile img{width:100%;height:220px;object-fit:cover;display:block;filter:brightness(0.9)}
.tile-title{position:absolute;left:18px;bottom:16px;color:#fff;font-size:1.25rem;text-shadow:0 6px 18px rgba(0,0,0,0.45)}
.tile:focus{outline:2px solid rgba(0,0,0,0.06)}

@media (max-width:640px){.tile img{height:160px}.resources-hero h1{font-size:1.8rem}}
</style>

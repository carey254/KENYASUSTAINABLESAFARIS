import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ItineraryView from '../views/ItineraryView.vue'
import ContactView from '../views/ContactView.vue'
import ResourcesView from '../views/ResourcesView.vue'
import ToursView from '../views/ToursView.vue'
import DestinationsView from '../views/DestinationsView.vue'
import PrivacyPolicy from '../views/PrivacyPolicy.vue'
import TermsOfUse from '../views/TermsOfUse.vue'
import CookiePolicy from '../views/CookiePolicy.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Home - Sustainable Tourism' }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: { title: 'About Us - Sustainable Tourism' }
  },
  {
    path: '/itineraries',
    name: 'itineraries',
    component: ItineraryView,
    meta: { title: 'Itineraries - Sustainable Tourism' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: { title: 'Contact Us - Sustainable Tourism' }
  },
  {
    path: '/resources',
    name: 'resources',
    component: ResourcesView,
    meta: { title: 'Resources - Sustainable Tourism' }
  },
  {
    path: '/tours',
    name: 'tours',
    component: ToursView,
    meta: { title: 'Tours - Sustainable Tourism' }
  },
  {
    path: '/sustainability',
    name: 'sustainability',
    component: () => import('../views/SustainableTourismView.vue'),
    meta: { title: 'Sustainability - Sustainable Tourism' }
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: PrivacyPolicy,
    meta: { title: 'Privacy Policy - Sustainable Tourism' }
  },
  {
    path: '/terms-of-use',
    name: 'terms-of-use',
    component: TermsOfUse,
    meta: { title: 'Terms of Use - Sustainable Tourism' }
  },
  {
    path: '/cookie-policy',
    name: 'cookie-policy',
    component: CookiePolicy,
    meta: { title: 'Cookie Policy - Sustainable Tourism' }
  },
  {
    path: '/destinations',
    name: 'destinations',
    component: DestinationsView,
    meta: { title: 'Destinations - Sustainable Tourism' }
  },
  // Redirect unknown routes to home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Always scroll to top when navigating to a new route
    return { top: 0, behavior: 'smooth' }
  }
})

// Update document title based on route meta
router.beforeEach((to, from, next) => {
  document.title = to.meta?.title || 'Sustainable Tourism';
  next();
});

export default router

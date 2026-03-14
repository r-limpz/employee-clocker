import { createRouter, createWebHistory } from 'vue-router';
// Import everything from auth.ts now
import { getCurrentUser, isUserWhitelisted } from '../firebase/auth';

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to, from, next) => {
  const user = await getCurrentUser();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest);

  if (requiresAuth) {
    if (!user) {
      next({ name: 'Login' });
    } else {
      // Use the function imported from auth.ts
      const allowed = await isUserWhitelisted(user.email);
      if (allowed) {
        next();
      } else {
        next({ name: 'Login' });
        // Optional: you can remove this alert if your Login page 
        // already shows an "Access Denied" message
        alert("Access Denied: Your email is not authorized.");
      }
    }
  } else if (requiresGuest && user) {
    // If they are already logged in, don't let them see the login page
    next({ name: 'Dashboard' });
  } else {
    next();
  }
});

export default router;
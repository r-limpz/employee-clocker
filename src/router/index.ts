import { createRouter, createWebHistory } from 'vue-router';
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
      // User is not logged into Firebase at all
      next({ name: 'Login' });
    } else {
      // User is logged into Firebase, now check the Firestore bouncer
      const allowed = await isUserWhitelisted(user.email);
      if (allowed) {
        next();
      } else {
        // If not allowed, we MUST stay on Login or go to an error page.
        // We don't use alert() here because it blocks the redirect thread.
        next({ name: 'Login' });
      }
    }
  } else if (requiresGuest && user) {
    // If they are already logged in AND whitelisted, send to dashboard
    const allowed = await isUserWhitelisted(user.email);
    if (allowed) {
      next({ name: 'Dashboard' });
    } else {
      // If they are logged in but NOT whitelisted, let them see the Login error
      next();
    }
  } else {
    next();
  }
});

export default router;
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { getCurrentUser } from '../services/auth.service';
import { checkWhitelist } from '../services/whitelist.service';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/sign-in' },
  {
    path: '/sign-in',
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

router.beforeEach(async (to) => {
  const user = await getCurrentUser();
  const isAllowed = user ? await checkWhitelist(user.email) : false;

  // 1. Handle Protected Routes
  if (to.meta.requiresAuth) {
    if (!user || !isAllowed) {
      // Redirect to login if not authenticated or not whitelisted
      return { name: 'Login', query: { error: 'unauthorized' } };
    }
  }

  // 2. Handle Guest Routes (Sign-in page)
  if (to.meta.requiresGuest && user && isAllowed) {
    // If already logged in and allowed, skip login page and go to dashboard
    return { name: 'Dashboard' };
  }

  // 3. If no return is triggered, the navigation is implicitly allowed
});

export default router;
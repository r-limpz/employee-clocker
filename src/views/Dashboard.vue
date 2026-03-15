<script setup lang="ts">
import { useRouter } from 'vue-router';
import { auth, logout } from '../services/auth.service';

const router = useRouter();
const user = auth.currentUser;

const handleLogout = async () => {
  try {
    await logout();
    // Use replace instead of push so they can't "Go Back" into the dashboard
    router.replace('/sign-in');
  } catch (error) {
    console.error("Logout failed:", error);
  }
};
</script>

<template>
<span>Welcome, {{ user?.displayName }}</span>
      <button @click="handleLogout">Logout</button>
</template>

<style scoped>
</style>
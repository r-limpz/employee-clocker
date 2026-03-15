<script setup lang="ts">
import { auth } from '../services/config';
import { signOut } from 'firebase/auth';
import { useRouter } from 'vue-router';

const router = useRouter();
const user = auth.currentUser;

const logout = async () => {
  await signOut(auth);
  router.push('/');
};
</script>

<template>
  <div class="dashboard">
    <nav>
      <span>Welcome, {{ user?.displayName }}</span>
      <button @click="logout">Logout</button>
    </nav>
    <main>
      <h1>Private Dashboard</h1>
      <p>Only whitelisted users can see this.</p>
    </main>
  </div>
</template>
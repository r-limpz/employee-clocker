<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// Import the centralized login function we updated in auth.ts
import { loginWithGoogle } from '../firebase/auth';

const router = useRouter();
const error = ref<string | null>(null);
const loading = ref(false);

const handleLogin = async () => {
  error.value = null;
  loading.value = true; // Fixed: changed from .service to .value
  
  try {
    // This calls the logic we centralized in auth.ts
    const user = await loginWithGoogle();
    
    if (user) {
      console.log("Login successful! Redirecting to dashboard...");
      router.push('/dashboard');
    }
  } catch (err: any) {
    // If auth.ts throws "Your email is not authorized", it shows here
    error.value = err.message || "Login failed.";
    console.error("Login Error Details:", err);
  } finally {
    loading.value = false; // Fixed: changed from .service to .value
  }
};
</script>

<template>
  <div class="login-page">
    <h1>Member Login</h1>
    <button @click="handleLogin" :disabled="loading">
      <span></span>
     Sign in with Google
    </button>
    <p v-if="error" class="err" style="color: red;">{{ error }}</p>
  </div>
</template>
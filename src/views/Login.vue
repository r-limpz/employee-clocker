<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '../components/Button.vue';
import Clock from '../components/Clock.vue';
import DateDisplay from '../components/Date.vue'; // Renamed from 'Date' to avoid conflict with JS Date
import { loginWithGoogle } from '../services/auth.service';

const router = useRouter();
const errorMessage = ref<string | null | undefined>(null);
const isLoading = ref(false);

// Map technical errors to user-friendly messages
const ERROR_MAP: Record<string, string> = {
  'UNAUTHORIZED_EMAIL': 'Access restricted. Please ensure your account is whitelisted.',
  'auth/popup-closed-by-user': 'Login cancelled. Please try again.',
  'default': 'An unexpected error occurred. Please try again later.'
};

const handleLogin = async () => {
  if (isLoading.value) return;

  errorMessage.value = null;
  isLoading.value = true;
  
  try {
    const user = await loginWithGoogle();
    if (user) {
      await router.replace('/dashboard');
    }
  } catch (err: any) {
    // Check for our custom error code or Firebase error codes
    const code = err.message || err.code;
    errorMessage.value = ERROR_MAP[code] || ERROR_MAP.default;
    
    if (code === 'default') console.error("Login Critical Error: ", err);
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <main class="login-wrapper d-flex align-items-center justify-content-center p-3">
    <section class="login-card rounded-4 p-4 p-md-5 text-center w-100">
      <h1 class="text-white h2 fw-bold mb-0">Clocked it in!</h1>
      
      <div class="display-area my-5">
        <Clock class="text-white clock-font"/>
        <DateDisplay class="text-white-50 mt-2"/>
      </div>

      <div class="d-flex flex-column align-items-center gap-3">
        <Button 
          @click="handleLogin" 
          :disabled="isLoading" 
          class="custom-google-btn justify-content-center"
        >
          <template v-if="isLoading">
            <span class="spinner-border spinner-border-sm me-2"></span>
            <span>Signing in...</span>
          </template>
          <template v-else>
            <BIconGoogle class="me-2 text-primary" />
            <span>Sign in with Google</span>
          </template>
        </Button>

        <Transition name="fade">
          <p v-if="errorMessage" class="error-text text-warning small mb-0">
            {{ errorMessage }}
          </p>
        </Transition>
      </div>
    </section>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap');

.login-wrapper {
  min-height: 100vh;
  background: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
    url("/assets/bg-purple.png") no-repeat center center / cover fixed;
}

.login-card {
  max-width: 500px;
  background: rgba(255, 255, 255, 0.1); 
  backdrop-filter: blur(16px); 
  -webkit-backdrop-filter: blur(16px); 
  border: 1px solid rgba(255, 255, 255, 0.15); 
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
}

.clock-font {
  font-family: "JetBrains Mono", monospace !important;
  font-size: clamp(3.5rem, 10vw, 5.5rem); /* Responsive font sizing */
  line-height: 1;
  letter-spacing: -2px;
}

.custom-google-btn {
  width: 100%;
  max-width: 260px;
  height: 50px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.custom-google-btn:active {
  transform: scale(0.98);
}

.custom-google-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Error Message Animation */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
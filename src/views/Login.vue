<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '../components/Button.vue'
import Clock from '../components/Clock.vue';
import Date from '../components/Date.vue';
import { loginWithGoogle } from '../firebase/auth';

const router = useRouter();
const error = ref<string | null>(null);
const loading = ref(false);

const handleLogin = async () => {
  error.value = null;
  loading.value = true;

  try {
    const user = await loginWithGoogle();

    if (user) {
      router.replace('/dashboard');
    }
  } catch (err: any) {
    if (err.code === 'auth/cancelled-by-user') {
      error.value = "Login window was closed before finishing.";
    }
    // This matches the "Your email is not authorized" error we throw in auth.ts
    else if (err.message?.includes("not authorized") || err.code === 'unauthorized') {
      error.value = "Access restricted. Please ensure your account has been registered by an administrator.";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login-container">
    <div class="login-card position-absolute top-50 start-50 translate-middle rounded-4 row align-items-center card p-5 text-center" >
      <h1 class="w-full text-center text-white">Clocked it in!</h1>
      <div class="my-5">
        <Clock class="text-white"/>
        <Date class="text-white"/>
      </div>
      <div class="button-container d-flex justify-content-center">
        <Button :onClick="handleLogin" class="btn-md">
          <span class="google-icon">
            <i class="bi bi-google"></i>
          </span>
          <span>
            Sign in with Google
          </span>
        </Button>
      </div>
      <p v-if="error" class="err text-warning">{{ error }}</p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap');

.login-container {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("/assets/bg-purple.png") no-repeat fixed center / cover;
}
.login-card {
  width: 500px;
  background: rgba(255, 255, 255, 0.15); 
  backdrop-filter: blur(12px); 
  -webkit-backdrop-filter: blur(12px); 
  border: 1px solid rgba(255, 255, 255, 0.2); 
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

.clock-display {
  font-family: "JetBrains Mono", monospace !important;
  font-size: 5.5rem;
  line-height: 1; /* Prevents awkward spacing above/below large text */
}
</style>
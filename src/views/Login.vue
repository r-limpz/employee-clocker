<script setup lang="ts">
import { ref, onMounted } from 'vue';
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
    if (user) router.replace('/dashboard');
  } catch (err: any) {
    if (err.message?.includes("not authorized")) {
      error.value = "Access restricted. Please ensure your account is registered.";
    } else {
      error.value = "";
      console.error("Login error: ", err);
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login-container d-flex align-items-center justify-content-center p-3">
    <div class="login-card rounded-4 card p-4 p-md-5 text-center w-100" style="max-width: 500px;">
      <h1 class="text-white h2">Clocked it in!</h1>
      
      <div class="my-4 my-md-5">
        <Clock class="text-white clock-display"/>
        <Date class="text-white"/>
      </div>

      <div class="d-flex justify-content-center">
        <Button :onClick="handleLogin" class="custom-google-btn">
          <span class="me-2"><i class="bi bi-google"></i></span>
          <span>Sign in with Google</span>
        </Button>
      </div>
      
      <p v-if="error" class="err text-warning mt-3 mb-0">{{ error }}</p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap');

.login-container {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
              url("/assets/bg-purple.png") no-repeat fixed center / cover;
}

.login-card {
  background: rgba(255, 255, 255, 0.15); 
  backdrop-filter: blur(12px); 
  -webkit-backdrop-filter: blur(12px); 
  border: 1px solid rgba(255, 255, 255, 0.2); 
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

.clock-display {
  font-family: "JetBrains Mono", monospace !important;
  font-size: 5.5rem;
  line-height: 1;
}

.custom-google-btn {
  width: 240px !important;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

@media (max-width: 576px) {
  .clock-display {
    font-size: 3.5rem;
  }
}
</style>
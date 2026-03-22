import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginWithGoogle } from '@/services/auth.service';

// Map technical errors to user-friendly messages
const ERROR_MAP: Record<string, string> = {
  'UNAUTHORIZED_EMAIL': 'Access restricted. Please ensure your account is whitelisted.',
  'auth/popup-closed-by-user': 'Login cancelled. Please try again.',
  'default': 'An unexpected error occurred. Please try again later.'
};

export function useAuth() {
  const router = useRouter();
  const errorMessage = ref<string | null | undefined>(null);
  const isLoading = ref(false);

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
      const code = err.message || err.code;
      errorMessage.value = ERROR_MAP[code] || ERROR_MAP.default;
      
      if (code === 'default') console.error("Login Critical Error: ", err);
    } finally {
      isLoading.value = false;
    }
  };

  return {
    errorMessage,
    isLoading,
    handleLogin
  };
}
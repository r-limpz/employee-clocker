import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { auth, logout } from '@/services/auth.service';

export function useLogout(emit: (event: 'update:modelValue', value: boolean) => void) {
  const router = useRouter();
  const isPending = ref(false);
  const user = auth.currentUser;

  const close = () => {
    if (!isPending.value) emit('update:modelValue', false);
  };

  const handleLogout = async () => {
    isPending.value = true;
    try {
      await logout();
      emit('update:modelValue', false); // Close modal before routing
      await router.replace('/sign-in');
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      isPending.value = false;
    }
  };

  return {
    user,
    isPending,
    close,
    handleLogout
  };
}
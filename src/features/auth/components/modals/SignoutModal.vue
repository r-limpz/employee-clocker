<script setup lang="ts">
import { useLogout } from '@/features/auth/composables/useLogout';

const props = defineProps<{
  modelValue: boolean
}>();

const emit = defineEmits(['update:modelValue']);

// Inject the logic, passing the emit function so the composable can trigger it
const { user, isPending, close, handleLogout } = useLogout(emit);
</script>

<template>
  <Transition name="fade">
    <div 
      v-if="modelValue" 
      class="modal-backdrop fade show" 
      @click="close"
    ></div>
  </Transition>

  <Transition name="zoom">
    <div 
      v-if="modelValue" 
      class="modal fade show d-flex align-items-center justify-content-center" 
      style="display: block; pointer-events: none;" 
      tabindex="-1"
    >
      <div 
        class="modal-dialog m-0" 
        style="max-width: 380px; pointer-events: auto;" 
        @click.stop
      >
        <div class="modal-content border-0 shadow-lg p-3">
          <div class="modal-body text-center">
            <div class="mb-3">
              <i class="bi bi-door-open text-danger display-4"></i>
            </div>
            <h4 class="fw-bold">Sign Out</h4>
            <p class="text-muted small">
              Hi <span class="fw-medium">{{ user?.displayName || 'User' }}</span>, 
              are you sure you want to end your session?
            </p>
          </div>

          <div class="d-grid gap-2 p-2">
            <button 
              @click="handleLogout" 
              class="btn btn-danger py-2 fw-bold" 
              :disabled="isPending"
            >
              <span v-if="isPending" class="spinner-border spinner-border-sm me-2"></span>
              Yes, Sign Me Out
            </button>
            <button 
              @click="close" 
              class="btn btn-light py-2" 
              :disabled="isPending"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Styles remain unchanged */
.modal-backdrop {
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(3px);
  z-index: 1055;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
}

.modal {
  z-index: 1056;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  outline: 0;
}

.zoom-enter-active, .zoom-leave-active { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
.zoom-enter-from, .zoom-leave-to { opacity: 0; transform: scale(0.9); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const dateDisplay = ref('');
const isLoading = ref(true);
let timer = null;

const updateDate = () => {
  const now = new Date();
  dateDisplay.value = now.toLocaleDateString('en-PH', {
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric'
  });

  if (isLoading.value) isLoading.value = false;
};

onMounted(() => {
  updateDate();
  timer = setInterval(updateDate, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <div class="date-display">
    <div class="date w-full text-center">
      <span v-if="isLoading" class="placeholder col-4 placeholder-glow"></span>
      <template v-else>
        {{ dateDisplay }}
      </template>
    </div>
  </div>
</template>
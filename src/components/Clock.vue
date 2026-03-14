<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const timeDisplay = ref({
  hours: '--',
  minutes: '--',
  ampm: '--'
});
const isLoading = ref(true);
let timer = null;

const updateClock = () => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? "PM" : "AM";
  
  hours = hours % 12 || 12;
  const hoursStr = String(hours).padStart(2, '0');

  timeDisplay.value = {
    hours: hoursStr,
    minutes: minutes,
    ampm: ampm
  };

  if (isLoading.value) isLoading.value = false;
};

onMounted(() => {
  updateClock();
  timer = setInterval(updateClock, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <div class="clock-display">
      <div v-if="isLoading" class="d-flex flex-wrap justify-content-center gap-3">
        <span class="placeholder col-2 placeholder-glow rounded-3"></span>
        <span class="placeholder col-2 placeholder-glow rounded-3"></span>
        <span class="placeholder col-1 placeholder-glow rounded-3"></span>
      </div>
      
      <div v-else class="d-flex flex-wrap justify-content-center gap-2 align-items-center">
        <span>{{ timeDisplay.hours }}:{{ timeDisplay.minutes }}</span>
        <small id="ampm" class="ms-1">{{ timeDisplay.ampm }}</small>
      </div>
  </div>
</template>
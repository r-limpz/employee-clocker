<template>
  <div class="card border rounded-4 p-3 calendar-card">
    <div ref="calendarRoot" class="d-flex justify-content-center"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.css';

const calendarRoot = ref<HTMLElement | null>(null);
let fp: any = null;

onMounted(() => {
  if (calendarRoot.value) {
    fp = flatpickr(calendarRoot.value, {
      inline: true,
      monthSelectorType: 'static',
      showMonths: 1,
      // Optional: Add a custom prev/next icon if you want a more modern look
      prevArrow: `<span class="px-2">‹</span>`,
      nextArrow: `<span class="px-2">›</span>`,
    });
  }
});

onBeforeUnmount(() => {
  if (fp) fp.destroy();
});
</script>

<style scoped>
/* Ensure the card doesn't stretch too wide for a single month */
.calendar-card {
  max-width: 340px;
  display: inline-block; /* Keeps the card sized to the calendar */
  background-color: #fff;
}

/* Remove Flatpickr's internal borders/shadows so the Bootstrap Card is the only container */
:deep(.flatpickr-calendar) {
  box-shadow: none !important;
  border: none !important;
  background: transparent !important;
  width: 100%; /* Let it fill the card's padding */
}

/* Cleanup header styling to match the clean card look */
:deep(.flatpickr-months) {
  padding-bottom: 10px;
}

:deep(.flatpickr-current-month) {
  font-weight: 600;
  font-size: 1.1rem;
}

/* Hiding the year arrows/input for that ultra-minimal look */
:deep(.numInputWrapper span) {
  display: none;
}
</style>
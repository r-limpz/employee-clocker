<script setup lang="ts">
import UserNav from '@/features/auth/components/UserNav.vue';
import Calendar from '@/components/Calendar.vue';
</script>

<template>
  <UserNav class="p-2 d-flex justify-content-end"/>
  <div class=" dashboard-wrapper d-flex flex-column align-items-center justify-content-between p-3">
      <Calendar />
  </div>

</template>

<style scoped>
</style>
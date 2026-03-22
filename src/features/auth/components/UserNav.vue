<template>
  <div class="user-nav-wrapper">
    <div @click="isModalOpen = true" class="d-flex align-items-center gap-2" style="cursor: pointer;">
       <i class="bi bi-person-circle fs-4"></i>
    </div>

    <SignoutModal v-model="isModalOpen" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { auth } from '@/services/auth.service';
import SignoutModal from '@/features/auth/components/modals/SignoutModal.vue';

const user = auth.currentUser;
const isModalOpen = ref(false);
</script>
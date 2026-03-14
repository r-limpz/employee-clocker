<template>
  <button
    type="button"
    :class="buttonClass"
    :disabled="status === 'disabled'"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

/** * Types & Props  */
type ButtonStatus = 'success' | 'error' | 'disabled' | 'default';

interface Props {
  status?: ButtonStatus;
  onClick?: (event: MouseEvent) => void;
}

const props = withDefaults(defineProps<Props>(), {
  status: 'default',
  onClick: () => {}
});

/** * Computed Styling
 */
const buttonClass = computed(() => {
  const base = "btn btn-light border-0 d-flex align-items-center gap-3 p-3 rounded-4 ";
  
  /**
   * Mapping statuses to Bootstrap's native outline classes.
   * btn-outline-[color] automatically:
   * 1. Sets transparent background and colored text/border.
   * 2. On HOVER: Sets colored background and WHITE text.
   */
  const statusMap: Record<ButtonStatus, string> = {
    success:  "btn-outline-success",
    error:    "btn-outline-danger",
    disabled: "btn-outline-secondary opacity-50", // Added opacity for visual cue
    default:  "btn-outline-dark" // Fills black with white text on hover
  };

  const extraClasses = statusMap[props.status] || statusMap.default;
  return `${base} ${extraClasses}`.trim();
});

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>();

const handleClick = (event: MouseEvent) => {
  if (props.status !== 'disabled') {
    props.onClick(event); // Prop callback
    emit('click', event);  // Standard Vue emit
  }
};
</script>
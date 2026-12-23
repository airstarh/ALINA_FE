<template>
  <div
    class="file-filter"
  >
    <aInput
      :model-value="modelValue"
      modeEdit
      componentDisplay="block"
      :placeholder="$t('Search files')"
      @update:model-value="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<script>
import aInput from "@/components/_elements/CmpInput.vue";

export default {
  name: "CmpFileFilter",

  components: {
    aInput,
  },

  props: {
    modelValue: {
      type:    String,
      default: "",
    },
  },

  emits: ["update:modelValue"],
};
</script>

<style scoped lang="scss">
.file-filter {
  width: 100%;
}

.file-filter :deep(.aInput) {
  width: 100%;
  max-width: 100%;
}
</style>

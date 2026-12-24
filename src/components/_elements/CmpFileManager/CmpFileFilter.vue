<template>
  <div
    class="file-filter"
  >
    <CmpInput
      :model-value="modelValue"
      modeEdit
      componentDisplay="block"
      :placeholder="$t('Search files')"
      @update:model-value="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<script>
import CmpInput from "@/components/_elements/CmpInput.vue";

export default {
  name: "CmpFileFilter",

  components: {
    CmpInput,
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

<style scoped>
.a-shared-form-unit {
  margin-top: 5mm !important;
}
</style>

<style scoped lang="scss">
.file-filter {
  width: 100%;
}

.file-filter :deep(.a-shared-form-unit) {
  width: 100%;
  max-width: 100%;
}
</style>

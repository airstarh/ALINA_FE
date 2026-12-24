<template>
  <div
    class="file-order-controls a-shared-form-actions"
  >
    <CmpInput
      :model-value="fileOrder"
      type="number"
      modeEdit
      :disabled="true"
      inputWidth="8ch"
      :placeholder="$t('File Order')"
      componentDisplay="block"
    />
    <CmpInput
      v-if="smartOrdering"
      :modelValue="$t('i_up')"
      modeEdit
      type="button"
      fitContent
      :disabled="fileIndex === 0"
      @click="$emit('onMove', {index: fileIndex, offset: -1})"
    />
    <CmpInput
      v-if="smartOrdering"
      :modelValue="$t('i_down')"
      modeEdit
      type="button"
      fitContent
      :disabled="fileIndex === fileCount - 1"
      @click="$emit('onMove', {index: fileIndex, offset: 1})"
    />
    <CmpInput
      v-if="smartOrdering"
      :modelValue="$t('i_first')"
      modeEdit
      type="button"
      fitContent
      :disabled="fileIndex === 0"
      @click="$emit('onMoveTo', {index: fileIndex, targetIndex: 0})"
    />
    <CmpInput
      v-if="smartOrdering"
      :modelValue="$t('i_last')"
      modeEdit
      type="button"
      fitContent
      :disabled="fileIndex === fileCount - 1"
      @click="$emit('onMoveTo', {index: fileIndex, targetIndex: fileCount - 1})"
    />
  </div>
</template>

<script>
import CmpInput from "@/components/_elements/CmpInput.vue";

export default {
  name: "CmpFileOrderControls",

  components: {
    CmpInput,
  },

  props: {
    fileOrder: {
      type:    [String, Number],
      default: null,
    },

    fileIndex: {
      type:     Number,
      required: true,
    },

    fileCount: {
      type:     Number,
      required: true,
    },

    smartOrdering: {
      type:    Boolean,
      default: true,
    },
  },

  emits: ["onMove", "onMoveTo"],
};
</script>

<style scoped lang="scss">
.file-order-controls {
  align-items: center;
}

.file-order-controls :deep(.a-shared-form-unit) {
  width: auto;
}
</style>

<template>
  <div
    class="file-order-controls"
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
    <b-button
      v-if="smartOrdering"
      size="sm"
      class="btn btn-a"
      :disabled="fileIndex === 0"
      @click="$emit('onMove', {index: fileIndex, offset: -1})"
    >
      {{ $t("i_up") }}
    </b-button>
    <b-button
      v-if="smartOrdering"
      size="sm"
      class="btn btn-a"
      :disabled="fileIndex === fileCount - 1"
      @click="$emit('onMove', {index: fileIndex, offset: 1})"
    >
      {{ $t("i_down") }}
    </b-button>
    <b-button
      v-if="smartOrdering"
      size="sm"
      class="btn btn-a"
      :disabled="fileIndex === 0"
      @click="$emit('onMoveTo', {index: fileIndex, targetIndex: 0})"
    >
      {{ $t("i_first") }}
    </b-button>
    <b-button
      v-if="smartOrdering"
      size="sm"
      class="btn btn-a"
      :disabled="fileIndex === fileCount - 1"
      @click="$emit('onMoveTo', {index: fileIndex, targetIndex: fileCount - 1})"
    >
      {{ $t("i_last") }}
    </b-button>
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
  display: flex;
  align-items: center;
  gap: 3mm;
}

.file-order-controls :deep(.aInput) {
  width: auto;
}
</style>

<template>
  <div
    class="StandardButtons a-shared-form-actions"
  >
    <CmpInput
      :modelValue="$t(resetTxt)"
      modeEdit
      type="button"
      fitContent
      @click="$router.go()"
    />

    <CmpInput
      :modelValue="submitLabel"
      modeEdit
      type="button"
      fitContent
      @click="onGo"
    />
  </div>
</template>

<script>
import CmpInput from "@/components/_elements/CmpInput.vue";

export default {
  name:       "StandardButtons",
  components: {
    CmpInput,
  },

  props: {
    onGo:      Function,
    submitTxt: {
      default: "i_ok"
    },

    submitSuffix: {
      type:    String,
      default: "",
    },

    resetTxt: {
      default: "i_undo"
    },
  },

  computed: {
    submitLabel()
    {
      return `${this.$t(this.submitTxt)}${this.submitSuffix}`;
    },
  },
};
</script>

<style scoped lang="scss">
.StandardButtons {
  flex: 0 0 auto;
  width: max-content;
  max-width: 100%;

  & > .a-shared-form-unit {
    min-width: 8ch;
  }
}
</style>

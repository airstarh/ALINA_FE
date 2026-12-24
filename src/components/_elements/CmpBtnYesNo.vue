<template>
  <div
    class="StandardButtons"
  >
    <CmpInput
      :modelValue="$t(resetTxt)"
      modeEdit
      type="button"
      @click="$router.go()"
    />

    <CmpInput
      :modelValue="submitLabel"
      modeEdit
      type="button"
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
  display: flex;
  gap: 7mm;

  & > .aInput {
    min-width: 8ch;
  }
}
</style>

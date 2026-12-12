<template>
  <div
    class="StandardButtons"
  >
    <a
      class="btn btn-a"
      @click="() => { $router.go() }"
    >{{ $t(resetTxt) }}</a>

    <button
      type="button"
      class="btn btn-a"
      @click="event => { return onGo(event); }"
    >
      {{ $t(submitTxt) }}
      <slot
        name="submitSuffix"
      />
    </button>
  </div>
</template>

<script>
export default {
  name:  "StandardButtons",
  props: {
    onGo:      Function,
    submitTxt: {
      default: "i_ok"
    },

    resetTxt: {
      default: "i_undo"
    },
  }
};
</script>

<style scoped lang="scss">
.StandardButtons {
  display: flex;
  gap: 7mm;

  & > * {
    min-width: 8ch;
  }
}
</style>

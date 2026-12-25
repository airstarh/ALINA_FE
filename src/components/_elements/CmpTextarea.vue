<template>
  <div
    class="a-private-textarea a-shared-form-unit"
    :class="{ 'a-private-textarea-edit': modeEdit, 'a-private-textarea-fixed-width': inputWidth }"
    :style="{ display: componentDisplay }"
  >
    <label
      v-if="modeEdit"
      class="a-private-textarea-flex a-shared-form-unit"
      :class="{ 'a-private-textarea-label-above': labelAbove }"
      :for="idNameKey"
      :style="{ flexDirection: labelAbove ? 'column' : (flagLabelFirst ? 'row' : 'row-reverse') }"
    >
      <span
        v-if="label"
        class="a-private-textarea-label a-shared-form-caption"
        :style="computedStyleLabel"
      >{{ label }}</span>
      <textarea
        v-if="modeEdit"
        :id="idNameKey"
        class="a-shared-form-interactive"
        :value="modelValue"
        :placeholder="placeholder"
        :rows="rows"
        :cols="cols"
        :maxlength="maxLength"
        :tabindex="tabindex"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :style="computedStyleInput"
        :aria-label="label || placeholder"
        @input="onInput"
        @change="onChange"
      ></textarea>
    </label>
    <div
      v-else
      class="a-private-textarea-readonly-row"
      :class="{ 'a-private-textarea-label-above': labelAbove }"
      :style="{ flexDirection: labelAbove ? 'column' : (flagLabelFirst ? 'row' : 'row-reverse') }"
    >
      <span
        v-if="label"
        class="a-private-textarea-label"
        :style="computedStyleLabel"
      >{{ label }}</span>
      <span
        class="a-private-textarea-readonly"
        :style="computedStyleInput"
      >{{ formatter(modelValue) }}</span>
    </div>
  </div>
</template>

<script>
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";

export default {
  name: "CmpTextarea",

  props: {
    modelValue: { type: [String, Number], default: "" },

    modeEdit: { type: Boolean, default: false },

    label: { type: String, default: "" },

    labelAbove: { type: Boolean, default: false },

    placeholder: { type: String, default: "" },

    rows: { type: Number, default: 3 },

    cols: { type: Number, default: null },

    maxLength: { type: Number, default: null },

    tabindex: { type: Number, default: () => AlinaPageGlobalAnalyzer.tabindexNext() },

    disabled: { type: Boolean, default: false },

    readonly: { type: Boolean, default: false },

    required: { type: Boolean, default: false },

    idNameKey: { type: String, default: () => AlinaPageGlobalAnalyzer.idNameKeyNext() },

    componentDisplay: { type: String, default: "inline-block" },

    labelAlign: { type: String, default: "left" },

    inputAlign: { type: String, default: "left" },

    labelWidth: { type: String, default: null },

    inputWidth: { type: String, default: null },

    flagLabelFirst: { type: Boolean, default: true },

    formatter: { type: Function, default: (value) => value },
  },

  emits: ["update:modelValue", "change"],

  computed: {
    computedStyleLabel()
    {
      const style = { textAlign: this.labelAbove ? "left" : this.labelAlign };

      if (this.labelWidth && !this.labelAbove)
      {
        style.flex  = "none";
        style.width = this.labelWidth;
      }

      return style;
    },

    computedStyleInput()
    {
      const style = { textAlign: this.inputAlign };

      if (this.inputWidth)
      {
        style.flex  = "none";
        style.width = this.inputWidth;
      }

      return style;
    },
  },

  methods: {
    onInput(event)
    {
      this.$emit("update:modelValue", event.target.value);
    },

    onChange(event)
    {
      this.$emit("change", event.target.value);
    },
  },
};
</script>

<style scoped lang="scss">
.a-private-textarea {
  flex: 0 1 auto;
  max-width: 99%;
  min-width: 0;
  margin: 0;
}

.a-private-textarea-edit:not(.a-private-textarea-fixed-width) {
  flex: 1 1 10rem;
}

.a-private-textarea-flex {
  display: flex;
  flex-wrap: nowrap;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
}

.a-private-textarea-label-above {
  flex-wrap: nowrap;
  align-items: stretch;
}

.a-private-textarea-readonly-row {
  display: flex;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
}

.a-private-textarea-label,
.a-private-textarea-readonly {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.a-private-textarea-label {
  flex: 0 1 auto;
}

textarea,
.a-private-textarea-readonly {
  flex: 1 1 auto;
  min-width: 0;
}

textarea {
  display: block;
  box-sizing: border-box;
  height: auto;
  min-height: 3lh;
  border: 0.5px solid #666;
  border-radius: 8px;
  padding: 2px 2mm;
  color: inherit;
  background: #303030;
  resize: vertical;
}

.a-private-textarea-label-above textarea {
  flex: 0 0 auto;
  width: 100%;
  min-height: 3em;
}
</style>

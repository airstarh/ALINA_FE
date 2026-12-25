<template>
  <div
    class="a-shared-form-unit notranslate"
    :class="{
      'a-private-input-edit': modeEdit,
      'a-private-input-fixed-width': inputWidth,
      'a-private-input-fit-content': fitContent,
      'a-private-input-grow': grow,
      'a-private-input-block': componentDisplay === 'block' && !typeButton.includes(type),
      'a-private-input-choice': type === 'checkbox' || type === 'radio',
      'a-private-input-file': type === 'file',
    }"
    :style="{ display: componentDisplay }"
  >
    <template
      v-if="modeEdit"
    >
      <component
        :is="label === '' ? 'div' : 'label'"
        class="a-flex"
        :for="label === '' ? undefined : idNameKey"
        :class="{
          'a-shared-form-unit': label !== '',
          'a-flex-label-above': labelAbove,
          'a-private-input-no-caption': label === '',
          'a-private-input-no-caption-grow': grow && label === '',
        }"
      >
        <!-- Label Left -->
        <div
          v-if="label !== '' && flagLabelFirst"
          :class="[
            'a-shared-form-caption a-private-input-label-left',
            { 'a-shared-form-interactive a-shared-btn': type === 'file' }
          ]"
          :style="computedStyleLabel"
        >
          <span>{{ label }}<span
            v-if="type !== 'file'"
          >:&nbsp;</span></span>
        </div>

        <!-- Input -->
        <div
          class="a-shared-form-interactive-wrapper"
          :style="computedStyleInput"
        >
          <input
            :id="idNameKey"
            :type="type"
            :value="type === 'radio' ? value : modelValue"
            :checked="internalChecked"
            :name="idNameKey"
            :placeholder="placeholder"
            :style="computedInteractiveStyle"
            :maxlength="maxLength"
            :size="size"
            :max="max"
            :min="min"
            :tabindex="tabindex"
            :accept="accept"
            :multiple="multiple"
            :disabled="disabled"
            :readonly="readonly"
            :class="[
              'a-shared-form-interactive',
              { 'a-private-input-hidden': computedFlagDisplayNone },
              { 'a-shared-btn': typeButton.includes(type) },
            ]"
            :aria-label="placeholder"
            @input="onInput"
            @change="onChange"
            @click="onClick"
          />

          <div
            v-if="type === 'checkbox'"
            class="a-private-input-check-mark"
          >
            <span
              v-if="internalChecked"
            >V</span><span
              v-if="!internalChecked"
            >&nbsp;</span>
          </div>
        </div>

        <!-- Label Right -->
        <div
          v-if="label !== '' && !flagLabelFirst"
          class="a-shared-form-caption a-private-input-label-right"
          :style="computedStyleLabel"
        >
          <span>{{ label }}</span>
        </div>
      </component>
    </template>

    <template
      v-if="!modeEdit"
    >
      <template
        v-if="type === 'text'"
      >
        <a
          v-if="href"
          :href="href"
          :target="target"
          :download="download"
        >{{ formatter(modelValue) }}</a>

        <iframe
          v-else-if="src"
          :src="src"
          frameborder="1"
          width="98%"
          height="800px"
        ></iframe>

        <span
          v-else
        >{{ formatter(modelValue) }}</span>
      </template>

      <template
        v-else-if="type === 'email'"
      >
        <a
          :href="`mailto:${modelValue}`"
        >
          {{ formatter(modelValue) }}
        </a>
      </template>

      <template
        v-else-if="type === 'tel'"
      >
        <a
          :href="`tel:${modelValue}`"
        >
          {{ formatter(modelValue) }}
        </a>
      </template>
    </template>
  </div>
</template>
<script>
export default {
  name:  "CmpInput",
  props: {
    // Common
    value: {
      type:    [String, Number, Boolean, Object],
      default: "",
    },

    // TYPE=RADIO ONLY: Current selected value (from parent v-model)
    modelValue: {
      type:    [String, Number, Boolean, Object],
      default: null,
    },

    modeEdit: {
      type:    Boolean,
      default: false,
    },

    label: {
      type:    String,
      default: "",
    },

    placeholder: {
      type:    String,
      default: "",
    },

    type: {
      type:    String,
      default: "text",
    },

    required: {
      type:    Boolean,
      default: false,
    },

    size: {
      type:    Number,
      default: null,
    },

    maxLength: {
      type:    Number,
      default: null,
    },

    max: {
      type:    Number,
      default: null,
    },

    min: {
      type:    Number,
      default: null,
    },

    tabindex: {
      type:    Number,
      default: function ()
      {
        return AlinaPageGlobalAnalyzer.tabindexNext();
      },
    },

    disabled: {
      type:    Boolean,
      default: null,
    },

    readonly: {
      type:    Boolean,
      default: false,
    },

    accept: {
      type:    String,
      default: null,
    },

    multiple: {
      type:    Boolean,
      default: null,
    },

    trueValue: {
      type:    [String, Number, Boolean, Object],
      default: 1,
    },

    falseValue: {
      type:    [String, Number, Boolean, Object],
      default: 0,
    },

    //  COMPONENT SPECIAL
    formatter: {
      type:    Function,
      default: (v) => v,
    },

    idNameKey: {
      type:    String,
      default: function ()
      {
        return AlinaPageGlobalAnalyzer.idNameKeyNext();
      },
    },

    componentDisplay: {
      type:    String,
      default: "inline-block",
    },

    labelAlign: {
      type:    String,
      default: "left",
    },

    labelAbove: {
      type:    Boolean,
      default: false,
    },

    inputAlign: {
      type:    String,
      default: "left",
    },

    labelWidth: {
      type:    String,
      default: null,
    },

    inputWidth: {
      type:    String,
      default: null,
    },

    controlHeight: {
      type:    String,
      default: null,
    },

    grow: {
      type:    Boolean,
      default: false,
    },

    fitContent: {
      type:    Boolean,
      default: false,
    },

    flagLabelFirst: {
      type:    Boolean,
      default: true,
    },

    href: {
      type:    String,
      default: null,
    },

    target: {
      type:    String,
      default: null,
    },

    download: {
      type:    String,
      default: null,
    },

    src: {
      type:    String,
      default: null,
    },
  },

  emits: ["change", "click", "update:modelValue"],
  data()
  {
    return {
      valueData: null,

      typeAll: [
        "text",
        "password",
        "email",
        "number",
        "tel",
        "url",
        "search",
        "date",
        "time",
        "datetime-local",
        "month",
        "week",
        "color",
        "checkbox",
        "radio",
        "file",
        "hidden",
        "submit",
        "reset",
        "button",
        "image",
        "range",
      ],

      typeText: [
        "text",
        "password",
        "email",
        "number",
        "tel",
        "url",
        "search",
        "date",
        "time",
        "datetime-local",
        "month",
        "week",
        "color",
        "range",
      ],

      typeFile: ["file"],

      typeButton: ["submit", "reset", "button", "image"],

      typeCheck: ["checkbox"],

      typeRadio: ["radio"],
    };
  },

  computed: {
    internalChecked()
    {
      if (this.typeRadio.includes(this.type))
      {
        return this.value === this.modelValue;
      }

      if (this.typeCheck.includes(this.type))
      {
        return this.modelValue === this.trueValue;
      }

      return null;
    },

    computedFlagDisplayNone()
    {
      return this.type === "file";
    },

    computedStyleLabel()
    {
      const style = {};

      if (this.labelWidth)
      {
        style["flex"]  = "none";
        style["width"] = this.labelWidth;
      }

      if (this.labelAlign)
      {
        style["text-align"] = this.labelAlign;
      }

      return style;
    },

    computedStyleInput()
    {
      const style = {};

      if (this.grow)
      {
        style["flex"]  = "1 1 auto";
        style["width"] = "100%";
      }
      else if (this.fitContent)
      {
        style["flex"]  = "0 0 auto";
        style["width"] = "max-content";
      }
      else if (this.inputWidth)
      {
        style["flex"]  = "none";
        style["width"] = this.inputWidth;
      }
      else if (this.componentDisplay === "block" && !this.typeButton.includes(this.type))
      {
        style["flex"]  = this.label !== "" && !this.labelAbove ? "1 1 0" : "none";
        style["width"] = this.label !== "" && !this.labelAbove ? "0" : "100%";
      }

      return style;
    },

    computedInteractiveStyle()
    {
      const style = {
        textAlign: this.inputAlign,
        width:     this.fitContent ? "auto" : "100%",
      };

      if (this.controlHeight)
      {
        style.height    = this.controlHeight;
        style.minHeight = this.controlHeight;
      }

      return style;
    },
  },

  methods: {
    onClick(event)
    {
      this.$emit("click", event);
    },

    onInput(event)
    {
      if (this.typeText.includes(this.type))
      {
        return this.alinaEmit(event);
      }
    },

    onChange(event)
    {
      if (
        this.typeFile.includes(this.type) ||
        this.typeCheck.includes(this.type) ||
        this.typeRadio.includes(this.type)
      )
      {
        return this.alinaEmit(event);
      }
    },

    alinaEmit(event)
    {
      switch (this.type)
      {
        case "submit":
        case "reset":
        case "button":
        case "image":
          break;
        case "radio":
          this.valueData = this.value;
          // Emit the radio's value when selected
          this.$emit("update:modelValue", this.valueData);
          this.$emit("change", this.valueData);
          break;
        case "checkbox":
          this.valueData = event.target.checked
            ? this.trueValue
            : this.falseValue;
          this.$emit("update:modelValue", this.valueData);
          this.$emit("change", this.valueData);
          break;
        case "file":
          if (event.target.files.length > 0)
          {
            this.valueData = Array.from(event.target.files);
            this.$emit("update:modelValue", this.valueData);
            this.$emit("change", this.valueData);
          }
          break;
        default:
          this.valueData = event.target.value;
          this.$emit("update:modelValue", this.valueData);
          break;
      }

      return this;
    },
  },
};
</script>
<style scoped lang="scss">
.a-shared-form-unit {
  flex: 0 1 auto;
  max-width: 99%;
  min-width: 0;
  margin: 0;

  &.a-private-input-file {
    width: 100%;
    max-width: 100%;
    flex: 1 1 100%;

    & .a-flex,
    & .a-shared-form-caption {
      width: 100%;
    }
  }

  &.a-private-input-edit:not(.a-private-input-fixed-width) {
    flex: 1 1 10rem;
  }

  &.a-private-input-edit.a-private-input-fit-content {
    flex: 0 0 auto;
    width: max-content;
  }

  &.a-private-input-grow {
    flex: 1 1 0;
    max-width: 100%;
    min-width: 0;
  }

  &.a-private-input-edit.a-private-input-block {
    flex: 0 0 auto;
    width: 100%;
    max-width: 100%;
  }

  &.a-private-input-choice {
    width: max-content;
    max-width: 100%;

    & .a-flex {
      width: max-content;
      max-width: 100%;
      gap: 2mm;
    }

    & .a-flex .a-shared-form-interactive-wrapper {
      flex: 0 0 auto;
      width: auto;
    }
  }

  & .a-flex {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-start;
    gap: 2px;
    width: 100%;

    & .a-shared-form-interactive-wrapper {
      display: flex;
      flex: 1 1 auto;
      width: 0;
      min-width: 0;
    }

    & .a-shared-form-caption {
      flex: 0 0 auto;
      min-width: 0;
      word-break: normal;
      word-wrap: break-word;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    & .a-shared-form-caption:first-child { flex: 0 0 auto; }
  }

  & .a-flex-label-above {
    flex-direction: column;
    align-items: stretch;
  }

  & .a-private-input-no-caption {
    flex: 0 0 auto;
    width: max-content;
    max-width: 100%;

    & .a-shared-form-interactive-wrapper {
      flex: 0 0 auto;
      width: max-content;
    }
  }

  & .a-private-input-no-caption-grow {
    width: 100%;
    max-width: 100%;
  }

  &.a-private-input-block .a-private-input-no-caption {
    width: 100%;
  }

  & .a-flex-label-above .a-shared-form-interactive-wrapper,
  & .a-flex-label-above .a-shared-form-caption {
    flex: 0 1 auto;
    width: 100%;
  }

  // region TEXT/NUMBER
  & input[type="text"],
  & input[type="password"],
  & input[type="email"],
  & input[type="tel"],
  & input[type="url"],
  & input[type="search"],
  & input[type="number"],
  & input[type="date"],
  & input[type="time"],
  & input[type="datetime-local"],
  & input[type="month"],
  & input[type="week"],
  & input[type="color"] {
    display: block;
  }

  & input[type="radio"] {
    display: block;
  }

  & .a-private-input-check-mark {
    height: 9mm;
    min-height: 9mm;
  }

  // endregion TEXT/NUMBER

  // region CHECKBOX
  & input[type="checkbox"] {
    display: none;
  }

  & input[type="checkbox"]+.a-private-input-check-mark {
    display: inline-block;
    // position: relative;
    // top: 15px;

    width: 1lh;
    height: 1lh;
    text-align: center;
    border-radius: 5px;

    color: #000000;
    background-color: #ff0000;
  }

  & input[type="checkbox"]:checked+.a-private-input-check-mark {
    background-color: #00ff00;
  }

  // endregion CHECKBOX

  & .a-private-input-hidden {
    display: none;
  }
}
</style>

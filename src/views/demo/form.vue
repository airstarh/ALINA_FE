<template>
  <main
    class="form-demo"
  >
    <header
      class="form-demo-header"
    >
      <h1>Common form elements</h1>
      <p>
        A small playground for the shared form components. Change values here
        to check both their appearance and their model behaviour.
      </p>
    </header>

    <form
      class="form-demo-grid"
      @submit.prevent
    >
      <section
        class="form-demo-card form-demo-card-wide"
      >
        <h2>Basic form row</h2>
        <div
          class="form-demo-first-row"
        >
          <CmpInput
            v-model="inputValues.text"
            modeEdit
            type="text"
            placeholder="Text"
            inputWidth="14rem"
          />
          <CmpSelect
            v-model="selectValues.single"
            modeEdit
            :options="selectOptions"
            placeholder="Select"
            inputWidth="14rem"
          />
          <CmpInput
            modelValue="Button"
            modeEdit
            type="button"
            fitContent
            idNameKey="demo-first-row-button"
          />
        </div>
      </section>

      <section
        class="form-demo-card form-demo-card-wide"
      >
        <h2>CmpInput · text and native input types</h2>
        <div
          class="form-demo-fields"
        >
          <CmpInput
            v-model="inputValues.text"
            label="Text"
            placeholder="Enter text"
            modeEdit
            type="text"
            inputWidth="18rem"
          />
          <CmpInput
            v-model="inputValues.email"
            label="Email"
            placeholder="name@example.com"
            modeEdit
            type="email"
            inputWidth="18rem"
          />
          <CmpInput
            v-model="inputValues.password"
            label="Password"
            placeholder="Password"
            modeEdit
            type="password"
            inputWidth="18rem"
          />
          <CmpInput
            v-model="inputValues.number"
            label="Number"
            modeEdit
            type="number"
            :min="0"
            :max="100"
            inputWidth="8rem"
          />
          <CmpInput
            v-model="inputValues.date"
            label="Native date"
            modeEdit
            type="date"
            inputWidth="12rem"
          />
          <CmpInput
            v-model="inputValues.time"
            label="Native time"
            modeEdit
            type="time"
            inputWidth="10rem"
          />
          <CmpInput
            v-model="inputValues.color"
            label="Color"
            modeEdit
            type="color"
            inputWidth="6rem"
          />
          <CmpInput
            v-model="inputValues.range"
            label="Range"
            modeEdit
            type="range"
            :min="0"
            :max="10"
            inputWidth="12rem"
          />
          <CmpInput
            v-model="inputValues.file"
            label="Custom file upload button"
            modeEdit
            type="file"
            accept="image/*"
            :multiple="true"
          />
        </div>
      </section>

      <section
        class="form-demo-card"
      >
        <h2>CmpInput · choices and actions</h2>
        <div
          class="form-demo-stack"
        >
          <div
            class="form-demo-choice-group"
          >
            <span
              class="form-demo-label"
            >Checkbox</span>
            <CmpInput
              v-model="inputValues.checked"
              label="I agree"
              modeEdit
              type="checkbox"
              :trueValue="true"
              :falseValue="false"
            />
          </div>

          <fieldset>
            <legend>Radio value</legend>
            <CmpInput
              v-model="inputValues.radio"
              value="one"
              label="One"
              modeEdit
              type="radio"
              idNameKey="demo-radio-one"
            />
            <CmpInput
              v-model="inputValues.radio"
              value="two"
              label="Two"
              modeEdit
              type="radio"
              idNameKey="demo-radio-two"
            />
            <CmpInput
              v-model="inputValues.radio"
              value="three"
              label="Three"
              modeEdit
              type="radio"
              idNameKey="demo-radio-three"
            />
          </fieldset>

          <div
            class="form-demo-buttons"
          >
            <CmpInput
              modelValue="Button"
              label="Button"
              modeEdit
              type="button"
              fitContent
              idNameKey="demo-button"
            />
            <CmpInput
              modelValue="Submit"
              label="Submit"
              modeEdit
              type="submit"
              fitContent
              idNameKey="demo-submit"
            />
            <CmpInput
              modelValue="Reset"
              label="Reset"
              modeEdit
              type="reset"
              fitContent
              idNameKey="demo-reset"
            />
          </div>
        </div>
        <pre
          class="form-demo-value"
        >{{ inputValues }}</pre>
      </section>

      <section
        class="form-demo-card form-demo-card-wide"
      >
        <h2>CmpInput · layout and readonly variants</h2>
        <div
          class="form-demo-stack"
        >
          <CmpInput
            v-model="inputValues.labelAbove"
            label="Label above"
            placeholder="Full width field"
            modeEdit
            labelAbove
            inputWidth="100%"
          />
          <CmpInput
            v-model="inputValues.labelAfter"
            label="Label after"
            placeholder="Label on the right"
            modeEdit
            :flagLabelFirst="false"
            inputWidth="16rem"
          />
          <div
            class="form-demo-readonly-row"
          >
            <CmpInput
              :modelValue="inputValues.readonly"
              label="Readonly text"
              :formatter="formatReadonly"
            />
            <CmpInput
              modelValue="demo@example.com"
              type="email"
              label="Readonly email"
            />
          </div>
        </div>
      </section>

      <section
        class="form-demo-card"
      >
        <h2>CmpSelect · local variants</h2>
        <div
          class="form-demo-stack"
        >
          <CmpSelect
            v-model="selectValues.single"
            label="Single"
            placeholder="Choose one"
            modeEdit
            :options="selectOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            v-model="selectValues.multiple"
            label="Multiple"
            modeEdit
            multiple
            :options="selectOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            v-model="selectValues.object"
            label="Return object"
            modeEdit
            returnObject
            :options="selectOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            v-model="selectValues.searchless"
            label="Not searchable"
            modeEdit
            :searchable="false"
            :options="selectOptions"
            inputWidth="18rem"
          />
        </div>
      </section>

      <section
        class="form-demo-card"
      >
        <h2>CmpSelect · tree and state variants</h2>
        <div
          class="form-demo-stack"
        >
          <CmpSelect
            v-model="selectValues.tree"
            label="Nested options"
            modeEdit
            :options="treeOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            v-model="selectValues.required"
            label="Required selection"
            modeEdit
            :allowEmpty="false"
            :options="selectOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            modelValue="disabled"
            label="Disabled"
            modeEdit
            disabled
            :options="selectOptions"
            inputWidth="18rem"
          />
          <CmpSelect
            modelValue="readonly"
            label="Readonly"
            :options="selectOptions"
          />
        </div>
        <pre
          class="form-demo-value"
        >{{ selectValues }}</pre>
      </section>

      <section
        class="form-demo-card form-demo-card-wide"
      >
        <h2>CmpDate</h2>
        <div
          class="form-demo-date-grid"
        >
          <CmpDate
            v-model="dateValues.dateTime"
            label="Date and time"
            format="dateTime"
            idq="demo-date-time"
          />
          <CmpDate
            v-model="dateValues.date"
            label="Date only"
            format="date"
            idq="demo-date"
          />
          <CmpDate
            v-model="dateValues.time"
            label="Time only"
            format="time"
            idq="demo-time"
          />
        </div>
      </section>

      <section
        class="form-demo-card form-demo-card-wide"
      >
        <h2>BorgEditor</h2>
        <BorgEditor
          v-model="editorValue"
        />
        <details>
          <summary>Current editor HTML</summary>
          <pre
            class="form-demo-value"
          >{{ editorValue }}</pre>
        </details>
      </section>
    </form>
  </main>
</template>

<script>
import BorgEditor from "@/components/_elements/BorgEditor/index.vue";
import CmpDate    from "@/components/_elements/CmpDate.vue";
import CmpInput   from "@/components/_elements/CmpInput.vue";
import CmpSelect  from "@/components/_elements/CmpSelect/index.vue";

const now = Math.floor(Date.now() / 1000);

export default {
  name: "DemoForm",

  components: {
    BorgEditor,
    CmpDate,
    CmpInput,
    CmpSelect,
  },

  data()
  {
    return {
      inputValues: {
        text:       "Example text",
        email:      "demo@example.com",
        password:   "secret",
        number:     42,
        date:       "2026-12-24",
        time:       "12:34",
        color:      "#7c3aed",
        range:      5,
        file:       [],
        checked:    false,
        radio:      "two",
        labelAbove: "A full-width value",
        labelAfter: "Right-aligned label",
        readonly:   "Read-only value",
      },

      selectValues: {
        single:     2,
        multiple:   [1, 4],
        object:     null,
        searchless: 3,
        tree:       "child-2",
        required:   null,
      },

      selectOptions: [
        {id: 1, option_value: "First option"},
        {id: 2, option_value: "Second option"},
        {id: 3, option_value: "Third option"},
        {id: 4, option_value: "Disabled option", disabled: true},
      ],
      treeOptions: [
        {
          id:           "group-a",
          option_value: "Group A",
          options:      [
            {id: "child-1", option_value: "Child 1"},
            {id: "child-2", option_value: "Child 2"},
          ],
        },
        {id: "standalone", option_value: "Standalone option"},
      ],
      dateValues: {
        dateTime: now,
        date:     now,
        time:     now,
      },

      editorValue: "<p>Try the shared <strong>BorgEditor</strong> here.</p>",
    };
  },

  methods: {
    formatReadonly(value)
    {
      return `✓ ${value}`;
    },
  },
};
</script>

<style scoped lang="scss">
.form-demo {
  box-sizing: border-box;
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem;
}

.form-demo-header {
  margin-bottom: 1.5rem;
}

.form-demo-header h1,
.form-demo-header p,
.form-demo-card h2 {
  margin-top: 0;
}

.form-demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.form-demo-card {
  min-width: 0;
  padding: 1rem;
  border: 1px solid #666;
  border-radius: 10px;
}

.form-demo-card-wide {
  grid-column: 1 / -1;
}

.form-demo-card h2 {
  font-size: 1.1rem;
}

.form-demo-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .75rem;
}

.form-demo-stack,
.form-demo-fields,
.form-demo-first-row,
.form-demo-buttons,
.form-demo-readonly-row,
.form-demo-date-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: .75rem;
}

.form-demo-first-row {
  align-items: center;
}

.form-demo-stack {
  flex-direction: column;
}

.form-demo-label,
legend {
  font-weight: 600;
}

.form-demo-choice-group,
fieldset {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem;
  margin: 0;
  padding: 0;
  border: 0;
}

fieldset {
  gap: .75rem;
}

legend {
  margin-right: .25rem;
}

.form-demo-value {
  max-width: 100%;
  margin: .75rem 0 0;
  padding: .75rem;
  overflow: auto;
  border-radius: 6px;
  background: #1118;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

@media (max-width: 800px) {
  .form-demo-grid,
  .form-demo-fields {
    grid-template-columns: 1fr;
  }

  .form-demo-card-wide {
    grid-column: auto;
  }
}
</style>

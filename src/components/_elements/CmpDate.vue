<template>
  <div
    class="alina-date-picker"
  >
    <div
      v-if="modeEdit"
      class="row g-0 align-items-center justify-content-between date-picker-row"
    >
      <div
        v-if="label.length"
        class="col-auto p-0 m-0"
      >
        <div>{{ $t(label) }}</div>
      </div>
      <div
        class="col"
      >
        <div
          class="row g-0 align-items-center justify-content-start date-picker-fields"
        >
          <div
            v-if="['date', 'dateTime'].includes(format)"
            class="col-auto text-nowrap date-picker-group"
          >
            <CmpInput
              v-model="year"
              :label='$t("DT_Y")'
              :placeholder="$t('YEAR')"
              :modeEdit="true"
              :maxLength="4"
              :max="9999"
              :min="0"
              type="number"
              :idNameKey="`year-${idq}`"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
            <CmpInput
              v-model="month"
              :label='$t("DT_M")'
              :placeholder="$t('MONTH')"
              :modeEdit="true"
              :maxLength="2"
              :max="12"
              :min="1"
              type="number"
              :idNameKey="`month-${idq}`"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
            <CmpInput
              v-model="day"
              :label='$t("DT_D")'
              :placeholder="$t('DAY')"
              :modeEdit="true"
              :maxLength="2"
              :max="31"
              :min="1"
              type="number"
              :idNameKey="`day-${idq}`"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
          </div>
          <div
            v-if="['time', 'dateTime'].includes(format)"
            class="col-auto text-nowrap date-picker-group"
          >
            <CmpInput
              v-model="hour"
              type="number"
              :placeholder="$t('HOUR')"
              :label='$t("DT_h")'
              :maxLength="2"
              :max="23"
              :min="0"
              :idNameKey="`hour-${idq}`"
              :modeEdit="true"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
            <CmpInput
              v-model="min"
              type="number"
              :placeholder="$t('MINUTE')"
              :label='$t("DT_m")'
              :maxLength="2"
              :max="59"
              :min="0"
              :idNameKey="`min-${idq}`"
              :modeEdit="true"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
            <CmpInput
              v-model="sec"
              type="number"
              :placeholder="$t('SECOND')"
              :label='$t("DT_s")'
              :maxLength="2"
              :max="59"
              :min="0"
              :idNameKey="`sec-${idq}`"
              :modeEdit="true"
              inputWidth="7ch"
              labelWidth="3ch"
              labelAlign="right"
            />
          </div>
          <div
            class="col-auto text-nowrap date-picker-group"
          >
            <strong>{{ UtilsDate.fromUnixToDateTime(valueData) }}</strong>
            <CmpInput
              :modelValue="$t('Set now')"
              modeEdit
              type="button"
              fitContent
              :idNameKey="`set-now-${idq}`"
              @click="setNow"
            />
          </div>
        </div>
      </div>
    </div>
    <template
      v-if="!modeEdit"
    >
      {{ doFormat(modelValue) }}
    </template>
  </div>
</template>

<script>

import UtilsDate from "@/Utils/UtilsDate";
import CmpInput  from "@/components/_elements/CmpInput.vue";

export default {
  name: "AlinaDatePicker",

  components: {
    CmpInput
  },

  props: {
    modelValue: {
      /**idq - ID qualifier*/
      type:    Number,
      default: Math.floor(new Date().getTime() / 1000),
    },

    idq: {
      /**idq - ID qualifier*/
      type:    String,
      default: '0',
    },

    label: {
      /**idq - ID qualifier*/
      type:    String,
      default: 'Date',
    },

    modeEdit: {
      type:    Boolean,
      default: true
    },

    format: {
      type:      String,
      default:   'dateTime',
      validator: function (f)
      {
        return ['dateTime', 'date', 'time'].indexOf(f) !== -1;
      }
    }
  },

  emits: ['update:modelValue'],

  data()
  {
    return {
      year:      1970,
      month:     1,
      day:       1,
      hour:      0,
      min:       0,
      sec:       0,
      dateObj:   new Date(),
      valueData: 0,
      UtilsDate,
    }
  },

  computed: {

  },

  watch: {
    year() { this.onChangeDate() },

    month() { this.onChangeDate() },

    day() { this.onChangeDate() },

    hour() { this.onChangeDate() },

    min() { this.onChangeDate() },

    sec() { this.onChangeDate() },
  },

  created()
  {
    this.valueToDateObj();
  },

  updated()
  {
    this.valueToDateObj();
  },

  methods: {

    valueToDateObj(v = null)
    {
      if (v === null) v = this.modelValue;

      this.dateObj = new Date(v * 1000);
      this.year    = this.dateObj.getFullYear();
      this.month   = this.dateObj.getMonth() + 1;
      this.day     = this.dateObj.getDate();
      this.hour    = this.dateObj.getHours();
      this.min     = this.dateObj.getMinutes();
      this.sec     = this.dateObj.getSeconds();
    },

    valueDataCalculate: function ()
    {
      this.dateObj   = UtilsDate.createLocalDate(
        this.year,
        this.month,
        this.day,
        this.hour,
        this.min,
        this.sec,
      );
      this.valueData = Math.floor(this.dateObj.getTime() / 1000);
      return this.valueData;
    },

    onChangeDate()
    {
      if (this.month < 1) this.month = 1;

      if (this.month > 12) this.month = 12;

      this.valueDataCalculate();

      this.$emit('update:modelValue', this.valueData);
    },

    setNow()
    {
      this.valueData = Math.floor((new Date()).getTime() / 1000);
      this.valueToDateObj(this.valueData);
      this.$emit('update:modelValue', this.valueData);
    },

    doFormat(value)
    {
      switch (this.format)
      {
        case 'time':
          return this.UtilsDate.fromUnixToTimeNoDate(value);
        case 'date':
          return this.UtilsDate.fromUnixToDateNoTime(value);
        case 'dateTime':
        default:
          return this.UtilsDate.fromUnixToDateTime(value);
      }
    }
  }
};
</script>

<style lang="scss">
.alina-date-picker {
  display: inline-block;

  .date-picker-row,
  .date-picker-fields {
    column-gap: .75rem;
    row-gap: .5rem;
  }

  .date-picker-group {
    display: flex;
    align-items: center;
    gap: .5rem;
  }

  .a-flex {
    margin-bottom: 0;
  }
}
</style>

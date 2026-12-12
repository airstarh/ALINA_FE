<template>
  <div
    class="d-flex align-items-center justify-content-center"
    style="height: 100vh"
  >
    <clock />
  </div>
</template>
<script>
// @ is an alias to /src
import Clock from "@/components/_widget/Clock";
export default {
  name:       "Informer",
  components: {
    Clock
  },

  data()
  {
    return {}
  },

  created() {},

  methods: {}
};
</script>

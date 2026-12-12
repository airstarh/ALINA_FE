<template>
  <div
    v-if="CU.ownsOrAdminOrModerator(owner_id) && !pageIsInIframe()"
    class="row g-0 BtnEditSaveCancelDelete"
  >
    <!--Edit-->
    <button
      v-if="!modeEdit"
      class="col btn btn-a"
      @click="onEdit"
    >
      {{ $t("i_edit") }}
    </button>

    <!--Save-->
    <button
      v-if="modeEdit"
      class="col btn btn-a"
      @click="onSave"
    >
      {{ $t("i_ok") }}
    </button>

    <!--Cancel-->
    <button
      v-if="modeEdit"
      class="col btn btn-a"
      @click="onCancel"
    >
      {{ $t("i_undo") }}
    </button>

    <!--Delete-->
    <button
      v-if="modeEdit"
      class="col btn btn-a"
      @click="onDelete"
    >
      {{ $t("i_delete") }}
    </button>
  </div>
</template>

<script>
import CurrentUser             from "@/services/CurrentUser";
import ConfigApi               from "@/configs/ConfigApi";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";

export default {
  name:  "BtnEditSaveCancelDelete",
  props: {
    subject: {
      type:    Object,
      default: () => {return {};},
    },

    owner_id: {
      type:    Number,
      default: () => null,
    },

    modeEdit: {
      type:    Boolean,
      default: false,
    },
  },

  emits: ["onSave", "onEdit", "onCancel", "onDelete"],
  data()
  {
    return {
      CU: CurrentUser.obj(),
      ConfigApi,
    };
  },

  methods: {
    onSave()
    {
      this.$emit("onSave", this.subject);
    },

    onEdit()
    {
      this.$emit("onEdit", this.subject);
    },

    onCancel()
    {
      this.$emit("onCancel", this.subject);
    },

    onDelete()
    {
      this.$emit("onDelete", this.subject);
    },

    pageIsInIframe()
    {
      return AlinaPageGlobalAnalyzer.pageIsInIframe();
    },
  },
};
</script>

<style scoped lang="scss">
.BtnEditSaveCancelDelete {
  &.row {
    gap: 2px;
  }
  & button {
    min-height: 2ch;
    min-width: 4ch;
    padding: 3px;
    
  }
}
</style>

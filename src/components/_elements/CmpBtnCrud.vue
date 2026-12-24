<template>
  <div
    v-if="CU.ownsOrAdminOrModerator(owner_id) && !pageIsInIframe()"
    class="a-shared-form-actions a-shared-form-actions-end a-shared-form-actions-fill BtnEditSaveCancelDelete"
  >
    <!--Edit-->
    <CmpInput
      v-if="!modeEdit"
      :modelValue="$t('i_edit')"
      modeEdit
      type="button"
      fitContent
      @click="onEdit"
    />

    <!--Save-->
    <CmpInput
      v-if="modeEdit"
      :modelValue="$t('i_ok')"
      modeEdit
      type="button"
      fitContent
      @click="onSave"
    />

    <!--Cancel-->
    <CmpInput
      v-if="modeEdit"
      :modelValue="$t('i_undo')"
      modeEdit
      type="button"
      fitContent
      @click="onCancel"
    />

    <!--Delete-->
    <CmpInput
      v-if="modeEdit"
      :modelValue="$t('i_delete')"
      modeEdit
      type="button"
      fitContent
      @click="onDelete"
    />
  </div>
</template>

<script>
import CurrentUser             from "@/services/CurrentUser";
import ConfigApi               from "@/configs/ConfigApi";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";
import CmpInput                from "@/components/_elements/CmpInput.vue";

export default {
  name:       "BtnEditSaveCancelDelete",
  components: {
    CmpInput,
  },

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

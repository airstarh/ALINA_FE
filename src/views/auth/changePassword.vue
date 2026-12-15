<template>
  <div
    class="alina-form p-3 m-5 container mx-auto"
  >
    <h1>{{ $t("TXT_CHANGE_PASS") }}</h1>
    <CmpInput
      v-model="post.password"
      type="password"
      :placeholder="$t('TXT_PASSWORD')"
      :modeEdit="true"
      componentDisplay="block"
    />
    <br />
    <CmpInput
      v-model="post.confirm_password"
      type="password"
      :placeholder="$t('TXT_REPEAT')"
      :modeEdit="true"
      componentDisplay="block"
    />
    <CmpInput
      v-model="post.form_id"
      type="hidden"
      :modeEdit="true"
    />
    <div
      class="m-1"
    >
&nbsp;
    </div>
    <StandardButtons
      :onGo="runAJax"
    />
  </div>
</template>
<!--##################################################-->
<!--##################################################-->
<!--##################################################-->
<script>
// @ is an alias to /src
import StandardButtons from "@/components/_elements/CmpBtnYesNo.vue";
import ConfigApi       from "@/configs/ConfigApi";
import AjaxAlina       from "@/services/AjaxAlina";
import CmpInput        from "@/components/_elements/CmpInput.vue";

export default {
  name:       "AuthChangePassword",
  components: {
    CmpInput,
    StandardButtons
  },

  data()
  {
    return {
      options: {
        url: `${ConfigApi.url_base}/auth/ChangePassword`
      },

      post: {
        form_id:          'actionChangePassword',
        password:         '',
        confirm_password: '',
      }
    }
  },

  methods: {
    runAJax()
    {
      const oAjax = AjaxAlina.newInst({
        url:        this.options.url,
        postParams: this.post,
        method:     'POST',
        onDone:     (aja) =>
        {
        }
      })
        .go();
    }
  }
};
</script>
<!--##################################################-->
<!--##################################################-->
<!--##################################################-->

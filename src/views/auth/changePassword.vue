<template>
  <div
    class="alina-form p-3 m-5 container mx-auto"
  >
    <h1>{{ $t("TXT_CHANGE_PASS") }}</h1>
    <input
      v-model="post.password"
      type="password"
      :placeholder="$t('TXT_PASSWORD')"
      class="form-control"
    >
    <br>
    <input
      v-model="post.confirm_password"
      type="password"
      :placeholder="$t('TXT_REPEAT')"
      class="form-control"
    >
    <input
      v-model="post.form_id"
      type="hidden"
      class="form-control"
    >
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
import StandardButtons from "@/components/_elements/form/StandardButtons";
import ConfigApi       from "@/configs/ConfigApi";
import AjaxAlina       from "@/services/AjaxAlina";
import CurrentUser     from "@/services/CurrentUser";

export default {
  name:       "AuthChangePassword",
  components: {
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

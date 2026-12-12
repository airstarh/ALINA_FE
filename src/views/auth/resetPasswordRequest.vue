<template>
  <div
    class="alina-form p-3 m-5 container mx-auto"
  >
    <router-link
      to="/auth/login"
      class="btn btn-sm btn-primary"
    >{{ $t("TXT_LOGIN") }}
    </router-link>
    &nbsp;
    <router-link
      v-if="registrationAllowed"
      to="/auth/register"
      class="btn btn-sm btn-primary"
    >{{ $t("TXT_REGISTER") }}
    </router-link>
    <br>
    <br>
    <div
      class="alina-form"
    >
      <h1>{{ $t("TXT_RESET_PASS_REQUEST") }}</h1>
      <input
        v-model="post.mail"
        type="text"
        :placeholder="$t('TXT_MAIL')"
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
  name:       "AuthResetPasswordRequest",
  components: {
    StandardButtons
  },

  data()
  {
    return {
      registrationAllowed: String(import.meta.env.VITE_APP_ALINA_MENU_REGISTRATION || "") === "1",
      options:             {
        url: `${ConfigApi.url_base}/auth/ResetPasswordRequest`
      },

      post: {
        form_id: 'actionResetPasswordRequest',
        mail:    '',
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

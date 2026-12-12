<template>
  <div
    class="container"
  >
    <div
      class="row align-items-center vh-almost-100"
    >
      <div
        class="col-md-6 mx-auto"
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
        <form
          action=""
          method="post"
          enctype="multipart/form-data"
        >
          <h1>{{ $t("TXT_RESET_PASS_CODE") }}</h1>
          <input
            v-model="post.mail"
            type="text"
            :placeholder="$t('TXT_MAIL')"
            class="form-control"
          >
          <input
            v-model="post.reset_code"
            type="text"
            :placeholder="$t('TXT_CODE')"
            class="form-control"
          >
          <input
            v-model="post.password"
            type="password"
            :placeholder="$t('TXT_PASSWORD')"
            class="form-control"
          >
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
        </form>
      </div>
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
  name:       "AuthResetPasswordWithCode",
  components: {
    StandardButtons
  },

  data()
  {
    return {
      registrationAllowed: String(import.meta.env.VITE_APP_ALINA_MENU_REGISTRATION || "") === "1",
      options:             {
        url: `${ConfigApi.url_base}/auth/ResetPasswordWithCode`
      },

      post: {
        mail:             '',
        reset_code:       '',
        password:         '',
        confirm_password: '',
        form_id:          'actionResetPasswordWithCode',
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

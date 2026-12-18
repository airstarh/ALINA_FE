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
          <CmpInput
            v-model="post.mail"
            type="text"
            :placeholder="$t('TXT_MAIL')"
            :modeEdit="true"
            componentDisplay="block"
          />
          <CmpInput
            v-model="post.reset_code"
            type="text"
            :placeholder="$t('TXT_CODE')"
            :modeEdit="true"
            componentDisplay="block"
          />
          <CmpInput
            v-model="post.password"
            type="password"
            :placeholder="$t('TXT_PASSWORD')"
            :modeEdit="true"
            componentDisplay="block"
          />
          <CmpInput
            v-model="post.confirm_password"
            type="password"
            :placeholder="$t('TXT_REPEAT')"
            :modeEdit="true"
            componentDisplay="block"
          />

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
import ConfigFrontend from "@/configs/ConfigFrontend";

// @ is an alias to /src
import StandardButtons from "@/components/_elements/CmpBtnYesNo.vue";
import ConfigApi       from "@/configs/ConfigApi";
import AjaxAlina       from "@/services/AjaxAlina";
import CmpInput        from "@/components/_elements/CmpInput.vue";

export default {
  name:       "AuthResetPasswordWithCode",
  components: {
    CmpInput,
    StandardButtons
  },

  data()
  {
    return {
      registrationAllowed: String(ConfigFrontend.VITE_APP_ALINA_MENU_REGISTRATION || "") === "1",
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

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
    <br />
    <br />
    <div
      class="alina-form"
    >
      <h1>{{ $t("TXT_RESET_PASS_REQUEST") }}</h1>
      <CmpInput
        v-model="post.mail"
        type="text"
        :placeholder="$t('TXT_MAIL')"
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
  name:       "AuthResetPasswordRequest",
  components: {
    CmpInput,
    StandardButtons
  },

  data()
  {
    return {
      registrationAllowed: String(ConfigFrontend.VITE_APP_ALINA_MENU_REGISTRATION || "") === "1",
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

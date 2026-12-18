<template>
  <div
    class="alina-form p-3 m-5 container mx-auto"
  >
    <router-link
      v-if="registrationAllowed"
      to="/auth/register"
      class="btn btn-sm btn-primary"
    >{{ $t("TXT_REGISTER") }}
    </router-link>
    &nbsp;
    <router-link
      to="/auth/reset_password_request"
      class="btn btn-sm btn-primary"
    >{{ $t("TXT_RESET_PASS_REQUEST") }}
    </router-link>
    <br />
    <br />
    <div
      class="alina-form"
      @keyup.enter="runAJax"
    >
      <h1>{{ $t("TXT_LOGIN") }}</h1>
      <CmpInput
        v-model="post.mail"
        type="text"
        :placeholder="$t('TXT_MAIL')"
        :modeEdit="true"
        componentDisplay="block"
      />
      <br />
      <CmpInput
        v-model="post.password"
        type="password"
        :placeholder="$t('TXT_PASSWORD')"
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
import CurrentUser     from "@/services/CurrentUser";
import CmpInput        from "@/components/_elements/CmpInput.vue";

export default {
  name:       "AuthLogin",
  components: {
    CmpInput,
    StandardButtons
  },

  beforeRouteEnter(to, from, next)
  {
    next(vm =>
    {
      vm.referer = from.path;
    })
  },

  data()
  {
    return {
      referer:             null,
      registrationAllowed: String(ConfigFrontend.VITE_APP_ALINA_MENU_REGISTRATION || "") === "1",
      CurrentUser,
      options:             {
        url: `${ConfigApi.url_base}/auth/login`
      },

      post: {
        mail:     '',
        password: '',
        form_id:  'login',
      }
    }
  },

  created()
  {
    if (this.CurrentUser.obj().isLoggedIn())
    {
      console.log(">>>>>>>>>>>>>>>>>>>>");
      console.log("window.history.length");
      console.log(window.history.length);

      if (window.history.length >= 4)
      {
        history.go(-1);
      }
      else
      {
        this.$router.replace({path: '/auth/profile'});
      }
    }
  },

  methods: {
    runAJax()
    {
      const _t = this;
      AjaxAlina.newInst({
        url:        this.options.url,
        postParams: this.post,
        method:     'POST',
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            if (window.history.length >= 4)
            {
              history.go(-1);
            }
            else
            {
              _t.$router.replace({path: '/auth/profile'});
            }
          }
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

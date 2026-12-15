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
      to="/auth/reset_password_request"
      class="btn btn-sm btn-primary"
    >{{ $t("TXT_RESET_PASS_REQUEST") }}
    </router-link>

    <br />
    <br />
    <div
      class="alina-form"
    >
      <h1>{{ $t("TXT_REGISTER") }}</h1>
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
      <br />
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
      <CmpBtnYesNo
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
import CmpBtnYesNo from "@/components/_elements/CmpBtnYesNo.vue";
import ConfigApi   from "@/configs/ConfigApi";
import AjaxAlina   from "@/services/AjaxAlina";
import CurrentUser from "@/services/CurrentUser";
import CmpInput    from "@/components/_elements/CmpInput.vue";

export default {
  name:       "AuthRegister",
  components: {
    CmpInput,
    CmpBtnYesNo
  },

  data()
  {
    return {
      options: {
        url: `${ConfigApi.url_base}/auth/register`
      },

      post: {
        mail:             '',
        password:         '',
        confirm_password: '',
        form_id:          'actionRegister',
      }
    }
  },

  created()
  {
    if (CurrentUser.obj().isLoggedIn())
    {
      this.$router.replace({path: '/auth/profile'});
    }
  },

  methods: {
    runAJax()
    {
      AjaxAlina.newInst({
        url:        this.options.url,
        postParams: this.post,
        method:     'POST',
        onDone:     (aja) =>
        {
          //const id = CurrentUser.obj().attributes.id;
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

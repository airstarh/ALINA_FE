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
        <div
          class="alina-form"
        >
          <h1>{{ $t("TXT_LOGOUT") }}</h1>
          <div>Logging out...</div>
        </div>
      </div>
    </div>
  </div>
</template>
<!--##################################################-->
<!--##################################################-->
<!--##################################################-->
<script>
// @ is an alias to /src
import ConfigApi       from "@/configs/ConfigApi";
import AjaxAlina       from "@/services/AjaxAlina";
export default {
  name: "AuthLogout",

  data()
  {
    return {
      options: {
        url: `${ConfigApi.url_base}/auth/logout`
      },

      post: {
        form_id: 'actionLogout',
      }
    }
  },

  created()
  {
    this.runAJax();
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
          if (aja.resp?.ok)
          {
            this.$router.replace({ name: "feed" });
          }
        },
      })
        .go();
    }
  }
};
</script>
<!--##################################################-->
<!--##################################################-->
<!--##################################################-->

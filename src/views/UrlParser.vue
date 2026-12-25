<template>
  <div
    class="container px-0"
  >
    <div
      class="row"
    >
      <div
        class="col"
      >
        <h1
          class="mt-3 mb-3"
        >
          URL Parser + URL un-Parser (2 in 1)
          <b-button
            v-b-toggle.collapse-description
            class="m-1"
          >
            Description
          </b-button>
        </h1>
        <b-collapse
          id="collapse-description"
          class="ck-content mt-1 mb-1"
        >
          <p>This tool helps read complicated URLs and makes editing of URLs easier.</p>
        </b-collapse>

        <CmpTextarea
          v-model="url"
          idNameKey="url"
          label="URL"
          :labelAbove="true"
          :modeEdit="true"
          :rows="5"
          componentDisplay="block"
        />
        <CmpBtnYesNo
          :onGo="fromUrlToDetails"
          submitTxt="Parse"
          :submitSuffix="$t('i_down')"
        />
        <!-- ################################################## -->
        <!-- ################################################## -->
        <!-- ################################################## -->
        <div
          class="bg-dark p-1 mt-3"
        >
          <CmpBtnYesNo
            :onGo="fromDetailsToUrl"
            submitTxt="Un-Parse"
            :submitSuffix="$t('i_up')"
          />

          <CmpInput
            v-model="urlClean"
            label="Clean URL"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
            disabled
          />

          <!--protocol-->
          <CmpInput
            v-model="protocol"
            label="Protocol"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
          />

          <!--username-->
          <CmpInput
            v-model="username"
            label="User Name"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
          />

          <!--password-->
          <CmpInput
            v-model="password"
            label="Password"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
          />

          <!--domain-->
          <CmpInput
            v-model="domain"
            label="Domain"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
          />

          <!--port-->
          <CmpInput
            v-model="port"
            label="Port"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
          />

          <!--pathname-->
          <CmpInput
            v-model="pathname"
            label="Path"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
            disabled
          />

          <!--pathnameMultiline-->
          <CmpTextarea
            v-model="pathnameMultiline"
            idNameKey="pathnameMultiline"
            label="Path multilined"
            :labelAbove="true"
            :modeEdit="true"
            :rows="15"
            componentDisplay="block"
          />

          <!--getTxt-->
          <CmpInput
            v-model="getTxt"
            label="?Getas string"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="right"
            disabled
          />

          <!--region getJsonString -->
          <CmpTextarea
            v-model="getJsonString"
            idNameKey="getJsonString"
            label="?Get as JSON"
            :labelAbove="true"
            :modeEdit="true"
            :rows="15"
            componentDisplay="block"
          />
          <!--endregion GET JSON-->

          <!--hashTxt-->
          <CmpInput
            v-model="hashTxt"
            label="#Fragment as string"
            type="text"
            :modeEdit="true"
            componentDisplay="block"
            labelWidth="11vw"
            labelAlign="left"
            disabled
          />

          <!--hashJsonString-->
          <CmpTextarea
            v-model="hashJsonString"
            idNameKey="hashJsonString"
            label="#Fragment as JSON"
            :labelAbove="true"
            :modeEdit="true"
            :rows="15"
            componentDisplay="block"
          />
        </div>
      </div>
    </div>
  </div>
  <!-- /container -->
</template>

<script>
import CmpBtnYesNo from "../components/_elements/CmpBtnYesNo.vue";
import CmpInput    from "@/components/_elements/CmpInput.vue";
import CmpTextarea from "@/components/_elements/CmpTextarea.vue";
import UtilsURL    from "@/Utils/UtilsURL";
import UtilsData   from "@/Utils/UtilsData";
import UtilsStr    from "@/Utils/UtilsStr";
export default {
  name:       "UrlParser",
  components: {
    CmpBtnYesNo: CmpBtnYesNo,
    CmpInput,
    CmpTextarea,
  },

  data()
  {
    return {
      /////////////////////////////////
      //region Request
      url:               "https://USER:PASS@somehost.ru:8080/root/index2?p=val&lala[]=1&lala[]=Русские буквы#haha[]=1&haha[]=Слово",
      urlClean:          "",
      protocol:          "",
      username:          "",
      password:          "",
      domain:            "",
      port:              "",
      host:              "",
      pathname:          "",
      pathnameMultiline: "",
      getTxt:            "",
      getObj:            {},

      getJsonString: '',
      hashTxt:       "",
      hashObj:       {},

      hashJsonString: '',
      //endregion Request
      /////////////////////////////////
    };
  },

  computed: {},

  watch: {
    "getJsonString": function ()
    {
      this.getObj = UtilsData.jsonToObjOrString(this.getJsonString);
      this.getTxt = UtilsURL.castObjectToGetQueryString(this.getObj);
    },

    "hashJsonString": function ()
    {
      this.hashObj = UtilsData.jsonToObjOrString(this.hashJsonString);
      this.hashTxt = UtilsURL.castObjectToGetQueryString(this.hashObj, '', false);
    },

    "pathnameMultiline": function ()
    {
      this.pathname = this.pathnameMultiline.split("\n").join("/");
    },
  },

  created()
  {
    //this.fromUrlToDetails();
  },

  methods: {
    fromUrlToDetails()
    {
      let variative          = '';
      const res              = UtilsURL.parse(this.url);
      this.urlClean          = UtilsURL.unparse(res, ['pathname', 'hash']);
      this.protocol          = res.protocol;
      this.domain            = res.hostname;
      this.port              = res.port;
      this.host              = res.host;
      this.username          = res.username;
      this.password          = res.password;
      this.pathname          = res.pathname;
      variative              = UtilsStr.trimLeft(res.pathname, "/");
      this.pathnameMultiline = variative.split("/").join("\n");
      this.getTxt            = res.search;
      this.getObj            = res.searchObject;
      this.getJsonString     = JSON.stringify(res.searchObject, null, 6);
      this.hashTxt           = res.hash;
      this.hashObj           = res.hashObject;
      this.hashJsonString    = JSON.stringify(res.hashObject, null, 6);
    },

    fromDetailsToUrl()
    {
      const parser = {
        protocol: this.protocol,
        username: this.username,
        password: this.password,
        hostname: this.domain, //domain name only
        port:     this.port,
        pathname: this.pathname,
        getTxt:   this.getTxt,
        hash:     this.hashTxt,
      };
      this.url     = UtilsURL.unparse(parser);
    },
  }
};
</script>

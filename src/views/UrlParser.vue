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
        <form
          action=""
          method="post"
          enctype="multipart/form-data"
          class="alina-form"
        >
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="URL"
            />
            <textarea
              v-model="url"
              class="form-control"
              rows="5"
            ></textarea>
          </div>
          <StandardButtons
            :onGo="fromUrlToDetails"
            submitTxt="Parse"
          >
            <template
              #submitSuffix
            >
              <span><i
                class="bi bi-arrow-down"
              ></i></span>
            </template>
          </StandardButtons>
        </form>
        <!-- ################################################## -->
        <!-- ################################################## -->
        <!-- ################################################## -->
        <div
          class="bg-dark p-1 mt-3"
        >
          <StandardButtons
            :onGo="fromDetailsToUrl"
            submitTxt="Un-Parse"
          >
            <template
              #submitSuffix
            >
              <span><i
                class="bi bi-arrow-up"
              ></i></span>
            </template>
          </StandardButtons>
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Clean URL"
              :greyed="true"
            />
            <input
              v-model="urlClean"
              type="text"
              class="form-control"
              disabled
            />
          </div>

          <!--protocol-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Protocol"
            />
            <input
              v-model="protocol"
              type="text"
              class="form-control"
            />
          </div>

          <!--username-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="User Name"
            />
            <input
              v-model="username"
              type="text"
              class="form-control"
            />
          </div>

          <!--password-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Password"
            />
            <input
              v-model="password"
              type="text"
              class="form-control"
            />
          </div>

          <!--domain-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Domain"
            />
            <input
              v-model="domain"
              type="text"
              class="form-control"
            />
          </div>

          <!--port-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Port"
            />
            <input
              v-model="port"
              type="text"
              class="form-control"
            />
          </div>

          <!--pathname-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Path"
              badge="edit it below"
              :greyed="true"
            />
            <div
              class="input-group"
            >
              <span
                class="input-group-addon btn btn-secondary"
              >/</span>
              <input
                v-model="pathname"
                type="text"
                class="form-control"
                disabled
              />
            </div>
          </div>

          <!--pathnameMultiline-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Path multilined"
              badge="each line will be separated with / "
            />
            <textarea
              v-model="pathnameMultiline"
              class="form-control"
              rows="15"
            ></textarea>
          </div>

          <!--getTxt-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Get string"
              badge="edit it below"
              :greyed="true"
            />
            <div
              class="input-group"
            >
              <span
                class="input-group-addon btn btn-secondary"
              >?</span>
              <input
                v-model="getTxt"
                type="text"
                class="form-control"
                disabled
              />
            </div>
          </div>

          <!--region getJsonString -->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Get as JSON"
              badge='use valid JSON only, eg: "Quuted String", 123, [], {}'
            />
            <textarea
              v-model="getJsonString"
              class="form-control"
              rows="15"
            ></textarea>
          </div>
          <!--endregion GET JSON-->

          <!--hashTxt-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Hash as string"
              badge="edit it below"
              :greyed="true"
            />
            <div
              class="input-group"
            >
              <span
                class="input-group-addon btn btn-secondary"
              >#</span>
              <input
                v-model="hashTxt"
                type="text"
                class="form-control"
                disabled
              />
            </div>
          </div>

          <!--hashJsonString-->
          <div
            class="form-group mt-3"
          >
            <BtstrpBadge
              title="Hash as JSON"
              badge='use valid JSON only, eg: "Quuted String", 123, [], {}'
            />
            <textarea
              v-model="hashJsonString"
              class="form-control"
              rows="15"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- /container -->
</template>

<script>
import StandardButtons from "../components/_elements/CmpBtnYesNo.vue";
import BtstrpBadge     from "../components/_elements/CmpBadge.vue";
import UtilsURL        from "@/Utils/UtilsURL";
import UtilsData       from "@/Utils/UtilsData";
import UtilsStr        from "@/Utils/UtilsStr";
export default {
  name:       "UrlParser",
  components: {
    StandardButtons,
    BtstrpBadge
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

<style scoped></style>

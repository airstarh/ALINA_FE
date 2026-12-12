<template>
  <div
    class="container p-0 alina-ui-test-wrapper"
  >
    <div
      class="row g-0"
    >
      <div
        class="col"
      >
        <div
          class="alina-ui-test-unit"
        >
          <h1>Test</h1>
          <div>Test_Body</div>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>AlinaFileUploader</h1>
          <AlinaFileUploader
            :pArrFiles="[{ id: -5, name_human: 'TEST' }]"
          />
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>AlinaTableJson</h1>
          <AlinaTableJson
            :pJson="[
              { one: 1, teo: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 },
              { one: 1, teo: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 },
              { one: 1, teo: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 },
              { one: 1, teo: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 },
            ]"
          />
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Links and buttons</h1>
          <div>
            <a
              href="#middle"
            >a - Middle</a>
            |||
            <router-link
              :to="{ hash: 'middle' }"
            >rl - Middle</router-link>
            |||
            <button
              @click="gotoMiddle"
            >
              btn - Middle
            </button>
          </div>
          <br>

          <img
            alt="Vue logo"
            src="@/assets/logo.png"
            height="50"
            class="a-circle"
          >
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Avatar try</h1>
          <span
            class="btn-secondary text-start text-nowrap rounded-pill p-2"
          >
            <router-link
              :to="'/auth/profile/' + CurrentUser.id"
              class="fixed-height-150px"
            >
              <img
                v-if="CurrentUser.emblem"
                :src="CurrentUser.emblem"
                width="100px"
                class="a-circle"
              >
              <img
                v-if="!CurrentUser.emblem"
                src="@/assets/anarki.png"
                width="100px"
                class="a-circle"
              >
            </router-link>
            <router-link
              :to="'/auth/profile/' + CurrentUser.id"
              class="text-light"
            >
              {{
                UtilsStr.fullName(
                  CurrentUser.firstname,
                  CurrentUser.lastname,
                  CurrentUser.id
                )
              }}
            </router-link>
          </span>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>BorgEditor</h1>
          <h3>Editor</h3>
          <BorgEditor
            v-model="testEditor.aModel"
          />

          <div
            class="clear"
          >
&nbsp;
          </div>

          <h3>Result</h3>
          <BorgEditor
            v-model="testEditor.aModel"
            :modeEdit="false"
          />

          <div
            class="clear"
          >
&nbsp;
          </div>

          <h3>HTML</h3>
          <textarea
            v-model="testEditor.aModel"
            rows="5"
            style="width: 100%"
          />
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Linking</h1>
          <div>
            <h2>ROUTER-LINKS</h2>
            <router-link
              to="/about"
            >About</router-link>
            |||
            <router-link
              to="/about/001"
            >About 001</router-link>
            |||
            <router-link
              to="/about/002"
            >About 002</router-link>
            |||
            <router-link
              to="/about/003"
            >About 003</router-link>
          </div>
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>A-TAGS</h1>
          <a
            href="#/about"
          >a# About</a>
          |||
          <a
            href="#/about/001"
          >a# About 001</a>
          |||
          <a
            href="#/about/002"
          >a# About 002</a>
          |||
          <a
            href="#/about/003"
          >a# About 003</a>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>AlinaYandexMap</h1>
          <AlinaYandexMap
            :item="protoTale"
          />
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>SVG Icons</h1>
          <span
            style="color: #76ff03; background-color: #ffb74d"
          >
            <svg
              width="55"
              class="icon--inline"
              color="currentColor"
            >
              <use
                :href="iconFb"
              />
            </svg>
            <svg
              width="55"
              class="icon--inline"
              color="currentColor"
            >
              <use
                :href="iconFb"
              />
            </svg>
            <svg
              width="55"
              class="icon--inline"
              color="currentColor"
            >
              <use
                :href="iconSk"
              />
            </svg>

            <svg
              width="55"
            >
              <use
                :href="iconVk"
              />
            </svg>

            <svg
              width="55"
            >
              <use
                :href="iconWp"
              />
            </svg>

            <svg
              width="55"
              class="icon--inline"
              color="currentColor"
            >
              <use
                :href="iconVi"
              />
            </svg>

            <svg
              width="55"
            >
              <use
                :href="iconTg"
              />
            </svg>

            <svg
              width="55"
            >
              <use
                :href="iconIn"
              />
            </svg>
          </span>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1
            id="middle"
          >
            #Middle anchor
          </h1>
          <div
            class="clear"
          >
&nbsp;
          </div>
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Storage</h1>
          <div>
            <h2>{{ sProp }} : mapped from Store</h2>
          </div>
          <div>
            <h2>{{ $store.state.egStoreModule.sProp }} : direct from Store</h2>
          </div>
          <button
            @click="methChangeProp"
          >
            Change Prop
          </button>
          &nbsp;
          <button
            @click="log"
          >
            log
          </button>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Ajax tests</h1>
          <br>
          <button
            class="btn btn-lg btn-primary"
            @click="onClickBadResponse()"
          >
            TEST Bad Response
          </button>
          &nbsp;
          <button
            class="btn btn-lg btn-primary"
            @click="onTestPost()"
          >
            TEST POST
          </button>
          &nbsp;
          <button
            class="btn btn-lg btn-primary"
            @click="onTestSpinner()"
          >
            TEST SPINNER
          </button>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>AlinaDatePicker</h1>

          <AlinaDatePicker
            v-model="uts"
          />
          <br>
          <AlinaDatePicker
            v-model="uts"
            format="dateTime"
            :modeEdit="false"
          />
          <br>
          <AlinaDatePicker
            v-model="uts"
            format="date"
            :modeEdit="false"
          />
          <br>
          <AlinaDatePicker
            v-model="uts"
            format="time"
            :modeEdit="false"
          />
          <br>

          <p>{{ uts }} -> {{ UtilsDate.fromUnixToDateTime(uts) }}</p>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Date FNS</h1>
          <div>
            <!--<div>Now: {{ now }}</div>-->
            <div>Now: {{ UtilsDate.dateObjFormat(new Date()) }}</div>
            <div>Now: {{ UtilsDate.dateObjFormat(new Date()) }}</div>
            <div>Now: {{ UtilsDate.dateObjFormat(new Date(), "dd MMMM yyyy") }}</div>
            <div>Now: {{ UtilsDate.dateObjFormat(new Date(), "dd MMMM yyyy") }}</div>
            <div>Now: {{ UtilsDate.dateObjFormat(new Date(), "X") }}</div>
            <br>
            {{ dateExample }}
          </div>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Lodash</h1>
          <div>
            <!--##########-->
            <div>{{ JSON.stringify(lodashExample, null, 6) }}</div>
            <div>{{ JSON.stringify(lodashExample2, null, 6) }}</div>
            <!--##########-->
          </div>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>Bootstrap</h1>
          <div>
            <!-- Using modifiers -->
            <b-button
              v-b-modal.my-modal
            >
              Show Modal
            </b-button>

            <!-- Using value -->
            <b-button
              v-b-modal="'my-modal'"
            >
              Show Modal
            </b-button>

            <!-- The modal -->
            <b-modal
              id="my-modal"
            >
              Hello From My Modal!
            </b-modal>
          </div>
          <br>
          <div>
            <div>
              <p>
                <button
                  type="button"
                  class="btn btn-lg btn-secondary"
                >
                  Secondary
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-primary"
                >
                  Primary
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-success"
                >
                  Success
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-info"
                >
                  Info
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-warning"
                >
                  Warning
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-danger"
                >
                  Danger
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-link"
                >
                  Link
                </button>
                <button
                  type="button"
                  class="btn btn-lg btn-default text-white"
                >
                  Default
                </button>
              </p>
              <p>
                <button
                  type="button"
                  class="btn btn-secondary"
                >
                  Secondary
                </button>
                <button
                  type="button"
                  class="btn btn-primary"
                >
                  Primary
                </button>
                <button
                  type="button"
                  class="btn btn-success"
                >
                  Success
                </button>
                <button
                  type="button"
                  class="btn btn-info"
                >
                  Info
                </button>
                <button
                  type="button"
                  class="btn btn-warning"
                >
                  Warning
                </button>
                <button
                  type="button"
                  class="btn btn-danger"
                >
                  Danger
                </button>
                <button
                  type="button"
                  class="btn btn-link"
                >
                  Link
                </button>
                <button
                  type="button"
                  class="btn btn-default"
                >
                  Default
                </button>
              </p>
              <p>
                <button
                  type="button"
                  class="btn btn-sm btn-secondary"
                >
                  Secondary
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-primary"
                >
                  Primary
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-success"
                >
                  Success
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-info"
                >
                  Info
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-warning"
                >
                  Warning
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-danger"
                >
                  Danger
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-link"
                >
                  Link
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-default"
                >
                  Default
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>aInput</h1>
          <br><aInput
            v-model="aInputModel"
          /> <br><aInput
            v-model="aInputModel"
            modeEdit="true"
          />
          <br><aInput
            v-model="aInputModel"
            modeEdit="true"
          />
          inline
          <aInput
            v-model="aInputModel"
            modeEdit="true"
          />
          <br><aInput
            v-model="aInputModel"
            modeEdit="true"
            label="Label"
          />
          <br><aInput
            v-model="aInputModel"
            modeEdit="true"
            label="Label"
            :flagLabelFirst="false"
          />
          <br>
          <div>
            <aInput
              v-model="aInputModel"
              modeEdit="true"
              label="componentDisplay = block"
              componentDisplay="block"
            />
          </div>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>aSelect</h1>
          <p>Local search, single value:</p>
          <aSelect
            v-model="aSelectSingle"
            modeEdit
            label="Choice"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Nested groups and multiple values:
          </p>
          <aSelect
            v-model="aSelectMultiple"
            modeEdit
            multiple
            label="Choices"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Returns the complete selected object:
          </p>
          <aSelect
            v-model="aSelectObject"
            modeEdit
            returnObject
            clearable
            label="Object"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Remote search (tales; type part of a title):
          </p>
          <aSelect
            v-model="aSelectRemote"
            modeEdit
            label="Remote"
            :options="[]"
            :searchRemoteUrl="`${ConfigApi.url_base}/tale/feed/10/1`"
            remoteQueryParam="txt"
            remoteResponsePath="data.tale"
            labelKey="header"
          />
          <p
            class="mt-4"
          >
            Label after the select:
          </p>
          <aSelect
            v-model="aSelectLabelAfter"
            modeEdit
            label="Label after"
            :flagLabelFirst="false"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Block layout:
          </p>
          <aSelect
            v-model="aSelectBlock"
            modeEdit
            label="Block label"
            componentDisplay="block"
            inputWidth="100%"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Inline selects:
          </p>
          <aSelect
            v-model="aSelectInlineOne"
            modeEdit
            label="One"
            :options="aSelectOptions"
          />
          inline text
          <aSelect
            v-model="aSelectInlineTwo"
            modeEdit
            label="Two"
            :options="aSelectOptions"
          />
          <p
            class="mt-3"
          >
            Empty value forbidden; first enabled option is automatic:
          </p>
          <aSelect
            v-model="aSelectRequired"
            modeEdit
            label="Required"
            :allowEmpty="false"
            :options="aSelectOptions"
          />
          <pre
            class="mt-3"
          >single: {{ aSelectSingle }}
multiple: {{ aSelectMultiple }}
object: {{ aSelectObject }}
remote: {{ aSelectRemote }}
required: {{ aSelectRequired }}</pre>
        </div>
        <div
          class="clear"
        >
&nbsp;
        </div>

        <div
          class="alina-ui-test-unit"
        >
          <h1>The emd</h1>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapState } from "vuex";
import AnObject                             from "../services/AnObject";
import UtilsDate                            from "@/Utils/UtilsDate";
import AlinaDatePicker                      from "@/components/elements/form/AlinaDatePicker";
import AlinaYandexMap                       from "@/components/elements/form/AlinaYandexMap";
import AjaxAlina                            from "@/services/AjaxAlina";
import ConfigApi                            from "@/configs/ConfigApi";
import MessagesObj                          from "@/services/MessagesObj";
import SpinnerObj                           from "@/services/SpinnerObj";
import iconVk                               from "@/assets/svg/socialnets/vk.svg?url&no-inline";
import iconFb                               from "@/assets/svg/socialnets/fb.svg?url&no-inline";
import iconWp                               from "@/assets/svg/socialnets/whatsapp.svg?url&no-inline";
import iconTg                               from "@/assets/svg/socialnets/telgram.svg?url&no-inline";
import iconIn                               from "@/assets/svg/socialnets/linkedin.svg?url&no-inline";
import iconSk                               from "@/assets/svg/socialnets/skype.svg?url&no-inline";
import iconVi                               from "@/assets/svg/socialnets/viber.svg?url&no-inline";
import BorgEditor                           from "@/components/BorgEditor/index.vue";
import CurrentUser                          from "@/services/CurrentUser";
import UtilsStr                             from "@/Utils/UtilsStr";
import AlinaTableJson                       from "@/components/AlinaTableJson";
import AlinaFileUploader                    from "@/components/elements/form/AlinaFileUploader.vue";
import aInput                               from "@/components/elements/form/aInput.vue";
import aSelect                              from "@/components/elements/form/aSelect.vue";

export default {
  name:       "About",
  components: {
    AlinaDatePicker,
    AlinaYandexMap,
    AlinaTableJson,
    AlinaFileUploader,
    BorgEditor,
    aInput,
    aSelect,
  },

  data()
  {
    const twoWeeksFromNow = new Date();
    twoWeeksFromNow.setDate(twoWeeksFromNow.getDate() + 14);

    return {
      aInputModel:       "aInputModel",
      aSelectSingle:     2,
      aSelectMultiple:   [1, 4],
      aSelectObject:     null,
      aSelectRemote:     null,
      aSelectLabelAfter: 3,
      aSelectBlock:      4,
      aSelectInlineOne:  1,
      aSelectInlineTwo:  2,
      aSelectRequired:   null,
      aSelectOptions:    [
        { id: 1, option_value: "Alpha" },
        { id: 2, option_value: "Beta" },
        {
          group:   "Animals",
          options: [
            { id: 3, option_value: "Cat" },
            { id: 4, option_value: "Dog" },
            { Birds: [{ id: 5, option_value: "Owl" }] },
          ],
        },
        { Disabled: [{ id: 6, option_value: "Unavailable", disabled: true }] },
      ],
      protoTale: {
        header:        "This is Tale prototype",
        body:          "",
        body_txt:      "",
        geo_latitude:  66,
        geo_longitude: 66,
        geo_map_type:  "hybrid",
        geo_zoom:      2,
      },

      iconFb,
      iconVk,
      iconWp,
      iconTg,
      iconVi,
      iconSk,
      iconIn,
      ConfigApi,
      UtilsStr,
      lodashExample: [1, 2, 3, 4],
      picker8:       null,
      AnObject:      AnObject,
      dateExample:   "DEFAULT VALUE",
      uts:           1,
      testEditor:    {
        aModel:
          "Ra-ta-ta-ta VeryLongTextNoSpacesVeryLongTextNoSpacesVeryLongTextNoSpacesVeryLongTextNoSpacesVeryLongTextNoSpacesVeryLongTextNoSpacesVeryL",
      },

      CurrentUser: CurrentUser.obj().attributes,
    };
  },

  mounted()
  {
    this.svg001();
  },

  created()
  {
    this.dateplayer();
  },

  computed: {
    UtilsDate()
    {
      return UtilsDate;
    },

    ...mapState("egStoreModule", ["sProp"]),
    ...mapGetters("egStoreModule", ["gProp"]),
    lodashExample2()
    {
      return this.lodash.partition(this.lodashExample, (n) => n % 2);
    },
  },

  methods: {
    ...mapActions("egStoreModule", ["aProp"]),
    svg001() {},

    methChangeProp()
    {
      const value = this.sProp + 3;
      this.aProp(value);
      //this.flag = !this.flag;
    },

    dateplayer()
    {
      this.dateExample = UtilsDate.UnixSecsToFormat(1578535140);
    },

    onClickBadResponse()
    {
      AjaxAlina.newInst({
        method: "GET",
        url:    `${ConfigApi.url_base}/at/errors`,
        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            MessagesObj.set("SUCCESS");
          }
          else
          {
            MessagesObj.set("FAIL");
          }
        },
      }).go();
    },

    onTestPost()
    {
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${ConfigApi.url_base}/at/TestPost`,
        postParams: {
          form_id: "lalala",
        },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            MessagesObj.set("SUCCESS");
          }
          else
          {
            MessagesObj.set("FAIL");
          }
        },
      }).go();
    },

    onTestSpinner()
    {
      SpinnerObj.isOn = true;
    },

    gotoMiddle()
    {
      this.$router.push({ hash: "middle" });
    },

    log(data = null)
    {
      console.log("log ++++++++++");
      console.log(data);
    },
  },
};
</script>

<style scoped>
.alina-ui-test-wrapper {
  & .alina-ui-test-unit {
    min-height: 99vh;
  }

  & .clear {
    height: 100px;
  }

  & * {
    /* outline: yellow solid 1px; */

    /* region WORD WRAP */
    /* word-break: break-word; */
    /* overflow-wrap: break-word; */
    /* word-wrap: break-word; Legacy */
    /* white-space: pre-wrap; */
    /* hyphens: auto; */
    /* -webkit-hyphens: auto; */
    /* endregion WORD WRAP */
  }
}
</style>

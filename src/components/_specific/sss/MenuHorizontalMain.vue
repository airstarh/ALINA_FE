<template>
  <div
    class="mb-1"
  >
    <b-navbar
      toggleable="lg"
      type="dark"
      class="corporate-bg-and-text sss-top-menu"
    >
      <!--################################################## -->
      <!--region ALWAYS-->
      <b-navbar-brand
        to="/"
      >
        ¯\_(ツ)_/¯
      </b-navbar-brand>
      <b-navbar-nav
        class="flex-row"
      >
        <b-nav-item
          to="/chat"
          class="m-2 sss-menu-icon-item"
          :title="$t('Chat')"
          :aria-label="$t('Chat')"
        >
          <span
            aria-hidden="true"
          >{{ $t('i_chat_dots_fill') }}</span>
        </b-nav-item>
        <b-nav-item
          v-if="CU.isLoggedIn()"
          to="/tale/upsert"
          class="m-2 sss-menu-icon-item"
        >
          <span>{{ $t('i_plus_circle_fill') }}</span>
        </b-nav-item>
        <b-nav-item
          v-if="CU.isLoggedIn()"
          to="/notification"
          class="m-2 sss-menu-icon-item"
        >
          <span>{{ $t('i_info_circle_fill') }}</span>
          <sup
            v-if="CU.attributes.count_notifications"
            class="btn btn-small btn-warning rounded-circle p-0 m-0 pe-1 ps-1"
            style="font-size: .8rem; line-height: 1.2rem; height:1.2rem; vertical-align: middle; left:-.3rem"
          >&nbsp;{{ CU.attributes.count_notifications }}&nbsp;</sup>
        </b-nav-item>
        <b-nav-item
          v-if="!CU.isLoggedIn()"
          to="/auth/login"
          class="m-2"
        >
          <button
            class="btn-sm btn-dark"
          >
            <span>{{ $t('i_check_square_fill') }}</span>
            {{ $t("TXT_LOGIN") }}
          </button>
        </b-nav-item>
      </b-navbar-nav>

      <!--endregion ALWAYS-->
      <!--################################################## -->
      <!--region SMALL/BIG SCREEN-->
      <b-navbar-toggle
        ref="menuToggle"
        target="nav-collapse"
      />
      <b-collapse
        id="nav-collapse"
        ref="menuPanel"
        v-model="mobileMenuOpen"
        is-nav
      >
        <b-navbar-nav>
          <b-nav-item-dropdown
            :text="$t('TXT_TOOLS')"
            toggle-class="corporate-bg-and-text text-decoration-none"
            class="m-2"
          >
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/tools/SerializedDataEditor`"
            >
              PHP-Serialized Data Editor online
            </b-dropdown-item>
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/tools/JsonSearchReplaceBeautify`"
            >
              JSON Search-Replace-Beautify online
            </b-dropdown-item>
            <b-dropdown-item
              to="/UrlParser"
            >
              URL Parser + URL un-Parser (2 in 1)
            </b-dropdown-item>
            <b-dropdown-item
              to="/CliParser"
            >
              CLI Parser
            </b-dropdown-item>
            <b-dropdown-item
              to="/Informer"
            >
              {{ $t('Chronometer') }}
            </b-dropdown-item>
          </b-nav-item-dropdown>

          <b-nav-item-dropdown
            v-if="CU.isAdmin()"
            :text="$t('TXT_TOOLS_ADMIN')"
            toggle-class="corporate-bg-and-text text-decoration-none"
            class="m-2"
          >
            <b-dropdown-item
              to="/RestCall"
            >
              HTTP calls with browser
            </b-dropdown-item>
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/SendRestApiQueries/BaseCurlCalls`"
            >
              HTTP calls with server
            </b-dropdown-item>
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/AdminDbManager/DbTablesColumnsInfo`"
            >
              DB Manger
            </b-dropdown-item>
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/admin/users`"
            >
              User Management
            </b-dropdown-item>
            <b-dropdown-item
              to="/about"
            >
              UI tests
            </b-dropdown-item>
          </b-nav-item-dropdown>

          <li
            class="nav-item m-2"
          >
            <b-form-select
              v-model="languageSelected"
              size="sm"
              :options="languageList"
              style="width: auto;"
            />
          </li>
        </b-navbar-nav>
        <!--################################################## -->
        <!--region USER-->
        <!-- Right aligned nav items -->
        <b-navbar-nav
          class="ms-auto"
        >
          <b-nav-item-dropdown
            end
            toggle-class="corporate-bg-and-text text-decoration-none zero-menu-user-toggle"
          >
            <!-- Using 'button-content' slot -->
            <template
              #button-content
            >
              <!--<em>{{this.CU.name()}}</em>-->
              <img
                v-if="CU.attributes.emblem"
                :src="CU.emblemUrl"
                :alt="CU.attributes.firstname"
                height="40px"
                class="a-circle"
              />
              <img
                v-if="!CU.isLoggedIn() || !CU.attributes.emblem"
                src="@/assets/anarki.png"
                height="40px"
                class="a-circle"
              />
              <span
                class="zero-menu-user-name me-1 ms-1"
              >{{ CU.attributes.firstname || CU.attributes.mail || 'ツ' }}</span>
            </template>
            <b-dropdown-item
              v-if="!CU.isLoggedIn()"
              to="/auth/login"
            >
              {{ $t("TXT_LOGIN") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="registrationAllowed && !CU.isLoggedIn()"
              to="/auth/register"
            >
              {{ $t("TXT_REGISTER") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="!CU.isLoggedIn()"
              to="/auth/reset_password_request"
            >
              {{ $t("TXT_RESET_PASS_REQUEST") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="!CU.isLoggedIn()"
              to="/auth/reset_password_with_code"
            >
              {{ $t("TXT_RESET_PASS_CODE") }}
            </b-dropdown-item>
            <!---->
            <b-dropdown-item
              v-if="CU.isLoggedIn()"
              to="/tale/upsert"
            >
              {{ $t("TXT_ADD_TALE") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="CU.isLoggedIn()"
              to="/auth/profile"
            >
              {{ $t("TXT_PROFILE") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="CU.isLoggedIn()"
              to="/auth/change_password"
            >
              {{ $t("TXT_CHANGE_PASS") }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="CU.isLoggedIn()"
              to="/auth/logout"
            >
              {{ $t("TXT_LOGOUT") }}
            </b-dropdown-item>
          </b-nav-item-dropdown>
        </b-navbar-nav>
        <!--endregion USER-->
        <!--################################################## -->
      </b-collapse>
      <!--endregion SMALL/BIG SCREEN-->
      <!--################################################## -->
    </b-navbar>

    <div
      style="width:95vw; margin: 10px auto; background-color: #221111; padding:5px 10px; border-radius: 10px;"
    >
      <div
        class="row g-0 align-items-center"
      >
        <div
          class="col-12 col-md-9"
        >
          Настоящим уведомляем, что данный сайт содержит информацию, доступ к которой ограничен для лиц младше 18 лет в соответствии с действующим законодательством РФ. Продолжая использование сайта, вы подтверждаете, что достигли возраста 18 лет и принимаете условия ограничения.
          <br />
          <br />
          Этот сайт использует cookies. Продолжая просмотр, вы соглашаетесь с использованием файлов cookie.
        </div>

        <div
          class="col-12 col-md-3 text-center"
        >
          <img
            :src="`${ConfigApi.url_base}/kiss/alina.img/age18.png`"
            alt="18+"
            height="150"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import useMobileMenu  from "@/services/useMobileMenu";
import ConfigFrontend from "@/configs/ConfigFrontend";

import CurrentUser   from "@/services/CurrentUser";
import ConfigApi     from "@/configs/ConfigApi";
import CurrentLocale from "@/services/CurrentLocale";

export default {
  name:  "MenuHorizontalMain",
  setup: useMobileMenu,
  data() 
  {
    return {
      ConfigApi,
      CU:                  CurrentUser.obj(),
      languageList:        CurrentLocale.variants,
      languageSelected:    CurrentLocale.language,
      registrationAllowed: String(ConfigFrontend.ALINA_FE_MENU_REGISTRATION || "") === "1",
    }
  },

  watch: {
    "CU": function (v) 
    {
    },

    languageSelected(newVal) 
    {
      this.setLocale(newVal);
    }
  },

  methods: {
    setLocale(newVal) 
    {
      this.languageSelected  = newVal;
      CurrentLocale.language = newVal;
      this.$i18n.locale      = newVal;
    }
  }
};
</script>

<style scoped lang="scss">
@media (max-width: 991.98px) {
  .sss-top-menu { align-items: center; padding: 2px !important; }
  .sss-top-menu :deep(.container), .sss-top-menu :deep(.container-fluid) { max-width: none; padding-left: 2px !important; padding-right: 2px !important; }
  .sss-top-menu :deep(.navbar-nav) { align-items: center; }
  .sss-top-menu :deep(.navbar-nav.flex-row) { height: 36px; }
  .sss-top-menu :deep(.nav-item.m-2) { margin: 0 !important; }
  .sss-top-menu :deep(.nav-link) { display: flex; align-items: center; height: 36px; padding: 2px !important; }
  .sss-menu-icon-item :deep(.nav-link) { justify-content: center; min-height: 36px; font-size: clamp(.85rem, 4vw, 1.3rem); line-height: 1; }
  .sss-menu-icon-item :deep(.nav-link span) { display: flex; align-items: center; justify-content: center; width: 32px; height: 36px; font-size: inherit; line-height: 1; }
  .sss-top-menu :deep(.navbar-brand), .sss-top-menu :deep(.navbar-toggler), .sss-top-menu :deep(.dropdown-toggle) { display: flex; align-items: center; padding: 2px !important; }
  .zero-menu-user-name { display: none; }
  .sss-top-menu :deep(.zero-menu-user-toggle)::after { display: none; }
}
</style>

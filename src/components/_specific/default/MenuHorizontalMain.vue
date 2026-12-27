<template>
  <div
    class="a-menu-shell mb-1 corporate-bg-and-text"
  >
    <b-navbar
      toggleable="lg"
      type="dark"
      class="a-menu corporate-bg-and-text"
    >
      <b-navbar-brand
        to="/"
        class="a-menu-brand corporate-bg-and-text"
      >
        <span
          class="a-menu-name-full"
        >{{ appName }}</span>
        <span
          class="a-menu-name-short"
        >{{ appNameShort }}</span>
      </b-navbar-brand>

      <b-navbar-nav
        class="a-menu-always flex-row"
      >
        <b-nav-item
          v-if="CU.isLoggedIn()"
          to="/tale/upsert"
          class="a-menu-icon-item"
          :title="$t('TXT_ADD_TALE')"
          :aria-label="$t('TXT_ADD_TALE')"
        >
          <span
            aria-hidden="true"
            class="a-menu-icon-glyph"
          >{{ $t('i_plus_circle_fill') }}</span>
        </b-nav-item>
        <b-nav-item
          v-if="CU.isLoggedIn()"
          to="/notification"
          class="a-menu-icon-item a-menu-notifications"
          :title="notificationsLabel"
          :aria-label="notificationsLabel"
        >
          <span
            aria-hidden="true"
            class="a-menu-icon-glyph"
          >{{ $t('i_info_circle_fill') }}</span>
          <sup
            v-if="CU.attributes.count_notifications"
            class="a-menu-notification-count btn btn-small btn-warning rounded-circle"
          >
            {{ CU.attributes.count_notifications }}
          </sup>
        </b-nav-item>
      </b-navbar-nav>

      <button
        ref="menuToggle"
        type="button"
        class="a-menu-toggle"
        :aria-label="appName"
        :aria-expanded="mobileMenuOpen"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <span
          class="a-menu-toggle-name"
        >{{ appNameShort }}</span>
      </button>

      <div
        id="a-menu-collapse"
        ref="menuPanel"
        class="a-menu-collapse"
        :class="{ 'is-mobile-open': mobileMenuOpen }"
      >
        <b-navbar-nav
          class="a-menu-groups"
        >
          <b-nav-item
            to="/"
            class="a-menu-mobile-home corporate-bg-and-text"
          >
            {{ appName }}
          </b-nav-item>

          <b-nav-item-dropdown
            v-if="CU.isLoggedIn()"
            :text="teamLabel"
            toggle-class="corporate-bg-and-text text-decoration-none a-menu-label"
            menu-class="corporate-bg-and-text"
            class="a-menu-group"
          >
            <b-dropdown-item
              to="/auth/users"
            >
              {{ peopleLabel }}
            </b-dropdown-item>
            <b-dropdown-item
              :to="{path: '/chat', query: {channel: 1}}"
            >
              {{ textChatLabel }}
            </b-dropdown-item>
            <b-dropdown-item
              href="/apps/vue3video/call?cRoomId=1"
            >
              {{ videoChatLabel }}
            </b-dropdown-item>
            <b-dropdown-item
              v-if="CU.isAdmin()"
              :href="`${ConfigApi.url_base}/admin/users`"
            >
              User Management
            </b-dropdown-item>
          </b-nav-item-dropdown>

          <b-nav-item-dropdown
            v-if="showSoftTools"
            :text="softToolsLabel"
            toggle-class="corporate-bg-and-text text-decoration-none a-menu-label"
            menu-class="corporate-bg-and-text"
            class="a-menu-group"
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
            :text="hardToolsLabel"
            toggle-class="corporate-bg-and-text text-decoration-none a-menu-label"
            menu-class="corporate-bg-and-text"
            class="a-menu-group"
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
              DB Manager
            </b-dropdown-item>
            <b-dropdown-item
              :href="`${ConfigApi.url_base}/addon/cam/`"
            >
              Borg WebCam
            </b-dropdown-item>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </div>

      <b-navbar-nav
        class="a-menu-account flex-row ms-auto"
      >
        <li
          class="nav-item a-menu-language"
        >
          <CmpSelect
            v-model="languageSelected"
            :options="languageList"
            :modeEdit="true"
            :allowEmpty="false"
            :clearable="false"
            :searchable="false"
            valueKey="value"
            labelKey="text"
            inputWidth="3ch"
          />
        </li>

        <b-nav-item-dropdown
          v-if="!CU.isLoggedIn()"
          end
          toggle-class="corporate-bg-and-text text-decoration-none a-menu-label"
          menu-class="corporate-bg-and-text"
          class="a-menu-account-dropdown"
        >
          <template
            #button-content
          >
            <span
              aria-hidden="true"
              class="a-menu-icon-glyph"
            >{{ $t('i_login') }}</span>
            <span>{{ $t('TXT_LOGIN') }}</span>
          </template>
          <b-dropdown-item
            to="/auth/login"
          >
            {{ $t('TXT_LOGIN') }}
          </b-dropdown-item>
          <b-dropdown-item
            v-if="registrationAllowed"
            to="/auth/register"
          >
            {{ $t('TXT_REGISTER') }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/auth/reset_password_request"
          >
            {{ $t('TXT_RESET_PASS_REQUEST') }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/auth/reset_password_with_code"
          >
            {{ $t('TXT_RESET_PASS_CODE') }}
          </b-dropdown-item>
        </b-nav-item-dropdown>

        <b-nav-item-dropdown
          v-else
          end
          toggle-class="corporate-bg-and-text text-decoration-none a-menu-user-toggle"
          menu-class="corporate-bg-and-text"
          class="a-menu-account-dropdown"
        >
          <template
            #button-content
          >
            <img
              v-if="CU.attributes.emblem"
              :src="CU.emblemUrl"
              :alt="userName"
              class="a-menu-avatar a-circle"
            />
            <img
              v-else
              src="@/assets/anarki.png"
              alt=""
              class="a-menu-avatar a-circle"
            />
            <span
              class="a-menu-user-name"
            >{{ userName }}</span>
          </template>
          <b-dropdown-item
            to="/auth/profile"
          >
            {{ $t('TXT_PROFILE') }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/tale/upsert"
          >
            {{ newPostLabel }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/notification"
          >
            {{ notificationsLabel }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/auth/change_password"
          >
            {{ $t('TXT_CHANGE_PASS') }}
          </b-dropdown-item>
          <b-dropdown-item
            to="/auth/logout"
          >
            {{ $t('TXT_LOGOUT') }}
          </b-dropdown-item>
        </b-nav-item-dropdown>
      </b-navbar-nav>
    </b-navbar>
  </div>
</template>

<script>
import useMobileMenu  from "@/services/useMobileMenu";
import ConfigFrontend from "@/configs/ConfigFrontend";

import CurrentUser   from "@/services/CurrentUser";
import ConfigApi     from "@/configs/ConfigApi";
import CurrentLocale from "@/services/CurrentLocale";
import CmpSelect     from "@/components/_elements/CmpSelect/index.vue";

export default {
  name:       "MenuHorizontalMain",
  components: {CmpSelect},

  setup: useMobileMenu,

  data()
  {
    return {
      ConfigApi,
      CU:                  CurrentUser.obj(),
      languageList:        CurrentLocale.variants,
      languageSelected:    CurrentLocale.language,
      appName:             ConfigFrontend.ALINA_FE_NAME || document.title,
      appNameShort:        ConfigFrontend.ALINA_FE_NAME_SHORT || ConfigFrontend.ALINA_FE_NAME || document.title,
      toolsAllowed:        String(ConfigFrontend.ALINA_FE_MENU_TOOL || "") === "1",
      registrationAllowed: String(ConfigFrontend.ALINA_FE_MENU_REGISTRATION || "") === "1",
    };
  },

  computed: {
    isRussian() { return String(this.languageSelected).toLowerCase().startsWith("ru"); },

    showSoftTools() { return this.toolsAllowed || this.CU.isAdmin(); },

    userName() { return this.CU.attributes.firstname || this.CU.attributes.mail || "ツ"; },

    teamLabel() { return this.isRussian ? "Команда" : "Team"; },

    peopleLabel() { return this.isRussian ? "Люди" : "People"; },

    textChatLabel() { return this.isRussian ? "Текстовый чат" : "Text chat"; },

    videoChatLabel() { return this.isRussian ? "Видео чат" : "Video chat"; },

    softToolsLabel() { return this.isRussian ? "Инструменты" : "Soft Tools"; },

    hardToolsLabel() { return this.isRussian ? "Приложения" : "Hard Tools"; },

    newPostLabel() { return this.isRussian ? "Новая публикация" : "New post"; },

    notificationsLabel() { return this.isRussian ? "Уведомления" : "Notifications"; },
  },

  watch: {
    languageSelected(newVal) { this.setLocale(newVal); },
  },

  methods: {
    setLocale(newVal)
    {
      this.languageSelected  = newVal;
      CurrentLocale.language = newVal;
      this.$i18n.locale      = newVal;
    },
  },
};
</script>

<style scoped>
.a-menu-shell, .a-menu { width: 100%; }
.a-menu-shell { margin-bottom: 50px !important; }
.a-menu { position: relative; display: flex; flex-wrap: nowrap; gap: 3mm; min-width: 0; padding: .25rem clamp(.35rem, 1vw, 1rem); }
.a-menu-brand, .a-menu-always, .a-menu-account, .a-menu-groups { flex-wrap: nowrap !important; align-items: center; }
.a-menu-brand { flex: 0 1 auto; min-width: 0; margin-right: 5mm; color: inherit; font-size: clamp(.72rem, 1.5vw, 1rem); font-weight: 700; line-height: 1.05; overflow-wrap: anywhere; text-align: left; }
.a-menu-name-short { display: none; }
.a-menu-always { flex: 0 0 auto; gap: 3mm; }
.a-menu-collapse { display: flex; min-width: 0; }
.a-menu-groups { min-width: 0; gap: 3mm; }
.a-menu-group, .a-menu-icon-item, .a-menu-language { min-width: 0; margin: 0; }
.a-menu-account { flex: 0 0 auto; min-width: 0; gap: 3mm; }
.a-menu-account-dropdown { min-width: 0; }
.a-menu :deep(.a-menu-account-dropdown .dropdown-toggle)::after { display: none; }
/* bootstrap-icons glyph ink sits high vs text-font strut; own strut centers it, nudge meets the adjacent text */
.a-menu-icon-glyph { font-family: "bootstrap-icons", sans-serif; line-height: 1; }
.a-menu-mobile-home { display: none; margin-right: 5mm; font-weight: 700; }
.a-menu-toggle { display: none; margin-right: 5mm; font-weight: 700; }
.a-menu-toggle-name { font: inherit; }
.a-menu-toggle:focus, .a-menu-toggle:focus-visible, .a-menu-toggle:active { outline: 0; box-shadow: none; }
.a-menu-icon-item :deep(.nav-link) { padding: .35rem .5rem; }
.a-menu :deep(.a-menu-label), .a-menu :deep(.a-menu-user-toggle) { display: flex; align-items: center; justify-content: center; min-width: 0; max-width: 18ch; padding: .35rem clamp(.3rem, .7vw, .65rem); color: inherit !important; font-size: clamp(.65rem, 1.15vw, .95rem); line-height: 1.05; overflow-wrap: anywhere; text-align: center; white-space: normal; }
.a-menu :deep(.a-menu-user-toggle) { flex-wrap: nowrap; gap: 1mm; font-size: .75rem; white-space: nowrap; }
.a-menu :deep(.dropdown-menu) { width: max-content; max-width: 90vw; color: inherit; background: var(--corporate-bg); }
.a-menu :deep(.dropdown-item) { width: max-content; min-width: 100%; max-width: 90vw; color: inherit; font-size: clamp(.72rem, 1.15vw, .95rem); white-space: normal; }
.a-menu :deep(.dropdown-item:hover), .a-menu :deep(.dropdown-item:focus) { color: inherit; background: var(--corporate-bg-a); }
.a-menu-language :deep(.nav-link) { padding: 0; }
.a-menu-language :deep(.aSelect) { margin: 0; color: inherit; font-size: .7rem; }
.a-menu-language :deep(.aSelect-field) { width: 3ch !important; min-width: 3ch; min-height: 28px; border: 0; border-radius: 0; padding: 0; background: transparent; }
.a-menu-language :deep(.aSelect-field input) { min-width: 0; width: 1px; }
.a-menu-language :deep(.aSelect-single) { left: 0; right: 0; overflow: visible; border: 0; border-radius: 0; padding: 0; background: transparent; text-overflow: clip; }
.a-menu-language :deep(.aSelect-arrow) { display: none; }
.a-menu-language :deep(.aSelect-menu) { right: auto; width: max-content; min-width: 100%; color: inherit; background: var(--corporate-bg); }
.a-menu-language :deep(.aSelect-option) { white-space: nowrap; }
.a-menu-notifications { position: relative; }
.a-menu-notification-count { position: absolute; top: -.1rem; right: -.15rem; min-width: 1.1rem; height: 1.1rem; margin: 0; padding: 0 .2rem; font-size: .7rem; line-height: 1.1rem; }
.a-menu-avatar { width: 32px; height: 32px; flex: 0 0 32px; object-fit: cover; }
.a-menu-user-name { min-width: 0; white-space: nowrap; }

@media (max-width: 991.98px) {
  .a-menu { align-items: center; gap: 2px; padding: 2px; }
  .a-menu :deep(.container), .a-menu :deep(.container-fluid) { max-width: none; padding-left: 2px !important; padding-right: 2px !important; }
  .a-menu-always, .a-menu-account { gap: 2px; align-items: center; }
  .a-menu-always { height: 36px; }
  .a-menu-icon-item { display: flex; align-items: center; align-self: center; height: 36px; }
  .a-menu-icon-item :deep(.nav-link) { display: flex; align-items: center; justify-content: center; align-self: center; height: 36px; min-height: 36px; padding: 2px; font-size: clamp(.85rem, 4vw, 1.3rem); line-height: 1; }
  .a-menu-icon-item :deep(.nav-link span) { display: flex; align-items: center; justify-content: center; width: 32px; height: 36px; font-size: inherit; line-height: 1; }
  .a-menu :deep(.dropdown-toggle) { display: flex; align-items: center; }
  .a-menu-toggle { display: flex; align-items: center; justify-content: center; min-height: 36px; margin-right: 2px; padding: 2px; }
  .a-menu-collapse { padding: 2px; }
  .a-menu :deep(.a-menu-label), .a-menu :deep(.a-menu-user-toggle) { padding: 2px; }
  .a-menu-user-name { display: none; }
  .a-menu-name-full { display: none; }
  .a-menu-name-short { display: inline; }
  .a-menu-brand { display: none; }
  .a-menu-toggle { order: -1; display: block; flex: 0 0 auto; min-width: 0; border: 0; color: inherit; background: transparent; }
  .a-menu-toggle-name { display: block; font-size: clamp(.75rem, 3.8vw, 1rem); line-height: 1; }
  .a-menu-collapse { position: absolute; z-index: 1050; top: calc(100% + 3mm); left: 0; right: 0; display: none; border-radius: 0 0 8px 8px; background: var(--corporate-bg); box-shadow: 0 8px 18px #0006; }
  .a-menu-collapse.is-mobile-open { display: block; }
  .a-menu-groups { flex-direction: column !important; align-items: stretch; }
  .a-menu-mobile-home { display: block; width: 100%; }
  .a-menu-mobile-home :deep(.nav-link) { width: 100%; color: inherit; font-size: .9rem; text-align: left; }
  .a-menu-group { width: 100%; }
  .a-menu :deep(.a-menu-label) { justify-content: flex-start; max-width: none; width: 100%; font-size: .9rem; text-align: left; }
  .a-menu-account { margin-left: auto !important; }
  .a-menu :deep(.a-menu-user-toggle) { max-width: none; }
  .a-menu-user-name { font-size: clamp(.62rem, 3vw, .9rem); }
}

@media (max-width: 430px) {
  .a-menu { padding-inline: .2rem; }
  .a-menu-brand { flex-basis: 1.8rem; font-size: .75rem; }
  .a-menu-language :deep(.aSelect-field) { padding: 0; }
  .a-menu-icon-item :deep(.nav-link) { padding: 2px; }
  .a-menu :deep(.a-menu-user-toggle), .a-menu :deep(.a-menu-label) { padding: 2px; }
  .a-menu-avatar { width: 28px; height: 28px; flex-basis: 28px; }
}
</style>

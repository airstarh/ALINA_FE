<template>
  <div>
    <div
      class="container mt-3 mb-3 p-0"
    >
      <div
        class="row g-0 mt-2 mb-2"
      >
        <div
          class="col"
        ></div>
        <div
          class="col a-shared-form-actions-stack"
        >
          <sup
            class="f-left text-sm"
          >[ID {{ post.id }}: {{ roleSummary(post) }}]</sup>
          <div
            v-if="CU.ownsOrAdminOrModerator(post.id)"
            class="a-shared-form-actions-stable"
          >
            <CmpInput
              :class="{ 'a-shared-form-action-placeholder': !options.modeEdit }"
              :modelValue="$t('i_delete')"
              modeEdit
              type="button"
              fitContent
              :disabled="!options.modeEdit"
              @click="ajaDeleteUser(post)"
            />
            <CmpInput
              :class="{ 'a-shared-form-action-placeholder': !options.modeEdit }"
              :modelValue="$t('i_undo')"
              modeEdit
              type="button"
              fitContent
              :disabled="!options.modeEdit"
              @click="$router.go()"
            />
            <CmpInput
              :modelValue="$t(options.modeEdit ? 'i_ok' : 'i_edit')"
              modeEdit
              type="button"
              fitContent
              @click="options.modeEdit ? runAJax() : options.modeEdit = true"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      class="container p-0 container-bio"
    >
      <div
        class="row-bio"
      >
        <div
          class="item-bio item-photo"
        >
          <CmpInput
            v-if="options.modeEdit"
            type="file"
            componentDisplay="block"
            :modeEdit="options.modeEdit"
            :label="$t('Upload')"
            accept="image/*"
            :multiple="false"
            :idNameKey="ConfigApi.ALINA_FILE_UPLOAD_KEY"
            @change="onChangeFileField"
          />
          <div></div>
          <img
            v-if="post.emblem"
            :src="emblemUrl"
            class="avatar rounded"
          />
          <img
            v-if="!post.emblem"
            src="@/assets/anarki.png"
            class="avatar"
          />
        </div>
        <div
          class="item-bio item-about-info"
          :class="{ 'profile-view': !options.modeEdit }"
        >
          <div
            class="item-about"
          >
            <div
              class="text-center"
            >
              <h1
                class="profile-name notranslate font-weight-bold"
                :class="{ 'profile-name-edit': options.modeEdit }"
              >
                <CmpInput
                  v-model="post.firstname"
                  :modeEdit="options.modeEdit"
                  :placeholder="$t('First name')"
                  inputAlign="center"
                  controlHeight="1.2em"
                />
                <CmpInput
                  v-model="post.lastname"
                  :modeEdit="options.modeEdit"
                  :placeholder="$t('Last name')"
                  inputAlign="center"
                  controlHeight="1.2em"
                />
              </h1>

              <div
                class="mb-4"
              >
                <AlinaDatePicker
                  v-model="post.birth"
                  label="Birth"
                  idq="birth"
                  class="notranslate"
                  format="dateTime"
                  :modeEdit="options.modeEdit"
                />
              </div>

              <div
                class="mb-4"
              >
                <CmpInput
                  v-model="post.mail"
                  type="email"
                  :formatter="UtilsStr.transformEmail"
                />
              </div>
            </div>
          </div>
          <div
            class="item-info"
          >
            <BorgEditor
              v-model="post.about_myself"
              :modeEdit="options.modeEdit"
            />
          </div>
        </div>
      </div>
    </div>

    <StandardButtons
      v-if="options.modeEdit"
      :onGo="runAJax"
      class="mt-5"
    />

    <UserAdminBlock
      v-if="canAdministrateUsers && post.id"
      :key="post.id"
      :userId="post.id"
      @saved="applyAdministrativeUpdate"
      @roles-changed="applyRoleSelection"
    />

    <div
      class="mt-5"
    >
&nbsp;
    </div>
    <tale_feed
      v-if="curId"
      route-context="profile"
      :doShowAuthorInfo="false"
      :queryProps="{owner: curId}"
    />
  </div>
</template>

<script>
// @ is an alias to /src
import StandardButtons from "@/components/_elements/CmpBtnYesNo.vue";
import CmpInput        from "@/components/_elements/CmpInput.vue";
import ConfigApi       from "@/configs/ConfigApi";
import AjaxAlina       from "@/services/AjaxAlina";
import CurrentUser     from "@/services/CurrentUser";
import AlinaDatePicker from "@/components/_elements/CmpDate.vue";
import tale_feed       from "@/views/tale/feed.vue";
import UtilsObject     from "@/Utils/UtilsObject";
import UtilsStr        from "@/Utils/UtilsStr";
import UtilsDate       from "../../Utils/UtilsDate";
import BorgEditor      from "@/components/_elements/BorgEditor/index.vue";
import UserAdminBlock  from "@/components/_elements/CmpUserAdminBlock.vue";
import {
  createProfileSessionKey,
  readSessionState,
  writeSessionState,
}                      from "@/services/FeedSessionState";
//#####
export default {
  name:       "AuthProfile",
  components: {
    StandardButtons,
    CmpInput,
    AlinaDatePicker,
    tale_feed,
    BorgEditor,
    UserAdminBlock,
  },

  beforeRouteLeave(to, from)
  {
    this.savedScrollPosition = window.scrollY;
    this.saveSessionState();
  },

  data()
  {
    return {
      UtilsStr,
      ConfigApi:           ConfigApi,
      CU:                  CurrentUser.obj(),
      savedScrollPosition: 0,
      options:             {
        url:        `${ConfigApi.url_base}/auth/profile`,
        urlEmblem:  `${ConfigApi.url_base}/FileUpload/CkEditor`,
        urlDelete:  `${ConfigApi.url_base}/auth/UserDelete`,
        dateFields: ['birth'],
        modeEdit:   false,
      },

      post: {
        id:           '',
        mail:         '',
        firstname:    '',
        lastname:     '',
        birth:        null,
        about_myself: '',
        emblem:       '',
        form_id:      'profile',
      }
    }
  },

  computed: {
    canAdministrateUsers()
    {
      return this.CU.isAdmin() || this.CU.isModerator();
    },

    emblemUrl()
    {
      return CurrentUser.emblemUrl(this.post.emblem);
    },

    UtilsDate()
    {
      return UtilsDate
    },

    curId()
    {
      let id = null;

      if (this?.$route?.params?.id)
      {
        id = this.$route.params.id;
      }
      else
      {
        id = CurrentUser.obj().attributes.id;
      }

      return id;
    }
  },

  watch: {
    curId: function (newVal)
    {
      this.fetchProfile(newVal);
    }
  },

  created()
  {
    if (!this.restoreSessionState())
    {
      this.fetchProfile(this.curId);
    }
  },

  mounted()
  {
    window.addEventListener("pagehide", this.saveSessionState);
  },

  activated()
  {
    this.$nextTick(() =>
    {
      window.scrollTo({
        left:     0,
        top:      this.savedScrollPosition,
        behavior: "auto",
      });
    });
  },

  beforeUnmount()
  {
    window.removeEventListener("pagehide", this.saveSessionState);
    this.saveSessionState();
  },

  methods: {
    roleSummary(person)
    {
      const roles = [...new Set((person.roles || []).map(role => String(role).trim()).filter(Boolean))];
      return roles.length ? roles.map(role => this.$t(role)).join(', ') : this.$t('NO_ROLES');
    },

    mergeProfile(user)
    {
      const roles     = Array.isArray(user?.roles)
        ? [...new Set(user.roles.map(role => String(role).trim()).filter(Boolean))]
        : [...(this.post.roles || [])];
      this.post       = UtilsObject.mergeRecursively(this.post, user);
      this.post.roles = roles;
    },

    sessionKey(owner = this.curId)
    {
      return createProfileSessionKey(owner);
    },

    saveSessionState()
    {
      this.savedScrollPosition = window.scrollY;
      writeSessionState(sessionStorage, this.sessionKey(), {
        post:           this.post,
        scrollPosition: this.savedScrollPosition,
      });
    },

    restoreSessionState()
    {
      const saved = readSessionState(sessionStorage, this.sessionKey());

      if (!saved?.post || String(saved.post.id) !== String(this.curId) || !Array.isArray(saved.post.roles))
      {
        return false;
      }

      this.post                = saved.post;
      this.savedScrollPosition = Number(saved.scrollPosition) || 0;
      return true;
    },

    //##################################################
    //region Define User
    fetchProfile(id, callback)
    {
      AjaxAlina.newInst({
        url:    `${this.options.url}/${id}`,
        method: 'GET',
        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.mergeProfile(aja.respBody.data.user);
            this.options.modeEdit = false;
            this.saveSessionState();
          }
        }
      })
        .go();
    }, //endregion Define User
    //##################################################
    ajaDeleteUser(post)
    {
      if (!confirm("Are you sure?")) { return; }

      if (!confirm("Are you REALLY sure???")) { return; }

      const _t     = this;
      post.form_id = 'actionUserDelete';
      AjaxAlina.newInst({
        method:     'POST',
        url:        `${this.options.urlDelete}/${post.id}`,
        postParams: post,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            _t.$router.replace({ path: `/tale/feed` });
          }
        }
      })
        .go();
    }, //##################################################
    runAJax()
    {
      const editableFields = ['id', 'mail', 'firstname', 'lastname', 'birth', 'about_myself', 'emblem', 'language'];
      const postParams     = Object.fromEntries(
        editableFields
          .filter(field => Object.prototype.hasOwnProperty.call(this.post, field))
          .map(field => [field, this.post[field]])
      );
      postParams.form_id   = 'profile';
      AjaxAlina.newInst({
        method: 'POST',
        url:    this.options.url,
        postParams,
        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            const savedUser = aja.respBody.data.user;
            this.mergeProfile(savedUser);

            if (this.CU.owns(savedUser.id ?? this.post.id))
            {
              this.CU.applyAttributes({
                ...this.CU.attributes,
                ...savedUser,
              });
            }

            this.options.modeEdit = false;
            this.saveSessionState();
          }
        }
      })
        .go();
    }, //##################################################
    onChangeFileField(fileList)
    {
      AjaxAlina.newInst({
        method:     'POST',
        url:        this.options.urlEmblem,
        enctype:    'multipart/form-data',
        postParams: {
          "form_id":  "actionCommon",
          "userfile": fileList,
        },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.post.emblem = aja.respBody.data.url;
            this.saveSessionState();
          }
        }
      })
        .go();
    },

    applyAdministrativeUpdate(savedUser)
    {
      this.mergeProfile(savedUser);

      if (this.CU.owns(savedUser.id))
      {
        this.CU.applyAttributes({...this.CU.attributes, ...savedUser});
      }

      this.saveSessionState();
    },

    applyRoleSelection(roles)
    {
      this.post.roles = [...new Set(roles)];
    },
  }
};
</script>

<style>
.profile-name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 5mm;
}

.profile-name-edit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
}

.profile-name-edit > .a-shared-form-unit {
  width: 100%;
  max-width: 100%;
}

.profile-name-edit .a-flex-no-caption,
.profile-name-edit .a-shared-form-interactive-wrapper {
  width: 100% !important;
}

.container-bio {
  container-type: inline-size;

  & .row-bio {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 28rem), 1fr));
    gap: 7mm;

    & .item-photo {
      text-align: center;

      & img {
        height: min(50vw, 50vh);
        width: min(100%, 500px);
        object-fit: cover;
      }
    }

    & .item-about-info {
      min-width: 0;
    }
  }
}

@container (min-width: 58rem) {
  .item-about .text-center {
    text-align: left !important;
  }

  .profile-name-edit input {
    text-align: left !important;
  }
}

@container (max-width: 57.999rem) {
  .item-about-info.profile-view {
    text-align: center;
  }

  .profile-name:not(.profile-name-edit) {
    justify-content: center;
  }
}
</style>

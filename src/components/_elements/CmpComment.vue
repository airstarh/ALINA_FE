<template>
  <div
    :style="dConf.style"
    class=""
  >
    <div
      class="mb-2"
    >
      <b-button
        v-b-toggle="`comment-collapse-${answer_to_tale_id}`"
        :class="[
          'comment-collapse-toggle',
          {
            'btn-md a-shared-btn': level == 1,
            'btn-sm a-shared-btn': level > 1,
          },
        ]"
      >
        {{ $t("COUNTER_COMMENTS", commentsTotal) }}
      </b-button>
    </div>
    <b-collapse
      :id="`comment-collapse-${answer_to_tale_id}`"
      :model-value="isExpanded"
      :visible="level == 3"
      @update:model-value="onExpandedChanged"
      @show="onExpandCommentList(`comment-collapse-${answer_to_tale_id}`)"
      @shown="pageRecalcIframeHeight"
      @hidden="pageRecalcIframeHeight"
    >
      <div
        :class="['comment-collapse-content', {'comment-collapse-content-feed': level == 1}]"
      >
        <!--##################################################-->
        <!--region SUBMITTED COMMENTS-->
        <div
          v-for="tale in displayedFeed"
          :key="tale.id"
          class=""
          :data-id="tale.id"
          :data-to="tale.answer_to_tale_id"
          :data-root="root_tale_id"
        >
          <div
            class="single-comment mt-5"
            :class="{
              'a-shared-highlight': $route.query.highlight == tale.id,
              'pinned-comment': Number(tale.is_sticked) === 1,
            }"
          >
            <!--##################################################-->
            <!--region User Info-->

            <UserAvatar
              :userId="tale.owner_id"
              :userFirstName="tale.owner_firstname"
              :userLastName="tale.owner_lastname"
              :emblemUrl="tale.owner_emblem"
              emblemWidth="min(50px, 5vmax)"
              :someDate="tale.publish_at"
              :isComment="true"
            />
            <!--endregion User Info-->
            <!--##################################################-->
            <!--region Comment body          -->
            <div
              class="mt-1"
            >
            &nbsp;
            </div>
            <div
              v-if="!state.feedsInEdit.includes(tale.id)"
              class="row g-0"
            >
              <div
                class="col"
              >
                <div
                  class="mt-1 mb-3"
                >
                  <BorgEditor
                    v-model="tale.body"
                    :modeEdit="false"
                  />
                </div>
              </div>
            </div>
            <!--################################################## -->
            <div
              v-else
              class="row g-0"
            >
              <div
                class="col"
              >
                <BorgEditor
                  v-model="tale.body"
                  @ready="pageRecalcIframeHeight()"
                />
              </div>
            </div>
            <div
              class="mt-3"
            >
            &nbsp;
            </div>
            <!--endregion Comment body          -->
            <!--##################################################-->
            <!--region Buttons, Likes-->
            <div
              class="row g-0 m-buttons-1"
            >
              <!--region Buttons EDIT CANCEL SUBMIT-->
              <div
                class="col"
              >
                <div
                  v-if="CU.ownsOrAdminOrModerator(tale.owner_id) || canPinComments"
                  class="d-flex"
                  style="gap: 3mm;"
                >
                  <template
                    v-if="CU.ownsOrAdminOrModerator(tale.owner_id)"
                  >
                    <CmpInput
                      :modelValue="$t('i_delete')"
                      type="button"
                      :modeEdit="true"
                      fitContent
                      @click="ajaDeleteComment(tale)"
                    />
                    <CmpInput
                      v-if="!state.feedsInEdit.includes(tale.id)"
                      :modelValue="$t('i_edit')"
                      type="button"
                      :modeEdit="true"
                      fitContent
                      @click="toggleCommentEditMode(tale)"
                    />
                    <CmpInput
                      v-if="state.feedsInEdit.includes(tale.id)"
                      :modelValue="$t('i_undo')"
                      type="button"
                      :modeEdit="true"
                      fitContent
                      @click="commentCancelEdit(tale)"
                    />
                    <CmpInput
                      v-if="state.feedsInEdit.includes(tale.id)"
                      :modelValue="$t('i_ok')"
                      type="button"
                      :modeEdit="true"
                      fitContent
                      @click="ajaCommentSave(tale)"
                    />
                  </template>
                  <CmpInput
                    v-if="canPinComments"
                    :modelValue="Number(tale.is_sticked) === 1 ? $t('i_unpin') : $t('i_pin')"
                    type="button"
                    :modeEdit="true"
                    fitContent
                    :title="$t(Number(tale.is_sticked) === 1 ? 'Unpin comment' : 'Pin comment')"
                    :placeholder="$t(Number(tale.is_sticked) === 1 ? 'Unpin comment' : 'Pin comment')"
                    @click="ajaSetCommentPinned(tale, Number(tale.is_sticked) === 1 ? 0 : 1)"
                  />
                </div>
              </div>
              <!--endregion Buttons EDIT CANCEL SUBMIT-->
              <!--region Likes-->
              <div
                class="col"
              >
                <div
                  class="text-end"
                >
                  <Like
                    :pAmountLikes="tale.count_like"
                    :pCurrentUserLiked="tale.current_user_liked"
                    :pAmountDislikes="tale.count_dislike"
                    :pCurrentUserDisliked="tale.current_user_disliked"
                    ref_table="tale"
                    :ref_id="tale.id"
                  />
                </div>
              </div>
            <!--endregion Likes-->
            </div>
          <!--endregion Buttons, Likes-->
          <!--##################################################-->
          </div>
          <div
            class="mt-2"
          >
          &nbsp;
          </div>
          <CmpComment
            v-if="tale.level < 2"
            :level="tale.level + 1"
            type="COMMENT"
            :root_tale_id="tale.root_tale_id"
            :answer_to_tale_id="tale.id"
            :count_by_answer_to_tale_id="tale.count_answer_to_tale_id"
            :root_tale_object="root_tale_object"
            :expanded-collapse-ids="expandedCollapseIds"
            @expanded-changed="$emit('expandedChanged', $event)"
          />
        </div>
        <Paginator
          :pageCurrentNumber="parseInt(feedPagination.pageCurrentNumber)"
          :pageSize="parseInt(feedPagination.pageSize)"
          :rowsTotal="parseInt(feedPagination.rowsTotal)"
          :pagesTotal="parseInt(feedPagination.pagesTotal)"
          :onClickPage="pageChange"
          :onClickMore="onClickMore"
          :onClickAll="onClickAll"
        />
        <!--endregion SUBMITTED COMMENTS-->
        <!--##################################################-->
        <!--region NEW COMMENT-->
        <div
          v-if="flagNewCommentAvailable()"
          class="new-comment-region"
        >
          <!--##################################################-->
          <!--region User Info-->

          <!--endregion User Info-->
          <!--##################################################-->
          <!--region EDITOR-->
          <div
            class="mt-5"
          >
          &nbsp;
          </div>
          <div
            :class="['alina-comment-editor', {'mt-5': level == 1}]"
          >
            <BorgEditor
              v-model="body"
              @ready="pageRecalcIframeHeight()"
            />
            <div
              class="row g-0"
            >
              <div
                class="col"
              >
              </div>
              <div
                class="col "
              >
                <div
                  style="display: flex; gap: 2mm; width: 100%;"
                >
                  <CmpInput
                    :modelValue="$t('i_clear')"
                    type="button"
                    :modeEdit="true"
                    fitContent
                    @click="body = ''"
                  />
                  <CmpInput
                    :modelValue="$t('i_ok')"
                    type="button"
                    :modeEdit="true"
                    grow
                    @click="ajaCommentAdd"
                  />
                </div>
              </div>
            </div>
          </div>
        <!--endregion EDITOR-->
        </div>
        <!--endregion NEW COMMENT-->
        <!--##################################################-->
        <div
          v-if="root_tale_object.is_comment_for_owner == 1"
          class="m-3"
        >
          {{ $t("Comments only for owner") }}
        </div>
        <!--##################################################-->
        <!--region Login or Register-->

        <div
          v-if="!CU.isLoggedIn()"
          class="col mt-5"
        >
          <a
            href="#/auth/login"
            class="btn btn-sm btn-primary"
            target="_top"
          >{{ $t("IMP_LOGIN") }}
          </a>
          <span
            v-if="registrationAllowed"
          >{{ $t("i_ok") }}</span>
          <a
            v-if="registrationAllowed"
            href="#/auth/register"
            class="btn btn-sm btn-primary"
            target="_top"
          >{{ $t("IMP_REGISTER") }}
          </a>
          {{ $t("to post comments") }}
        </div>
      <!--endregion Login or Register-->
      <!--##################################################-->
      </div>
    </b-collapse>
  </div>
</template>

<script>
import ConfigFrontend from "@/configs/ConfigFrontend";

import UtilsStr                from "@/Utils/UtilsStr.js";
import AjaxAlina               from "@/services/AjaxAlina";
import ConfigApi               from "@/configs/ConfigApi";
import UtilsArray              from "@/Utils/UtilsArray";
import Like                    from "@/components/_elements/CmpLike.vue";
import Paginator               from "@/components/_elements/CmpPaginator.vue";
import CurrentUser             from "@/services/CurrentUser";
import AlinaStorage            from "@/services/AlinaStorage";
import UserAvatar              from "@/components/_elements/CmpUserAvatar.vue";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";
import BorgEditor              from "@/components/_elements/BorgEditor/index.vue";
import CmpInput                from "@/components/_elements/CmpInput.vue";

export default {
  name:       "CmpComment",
  components: {
    UserAvatar,
    Paginator,
    Like,
    BorgEditor,
    CmpInput,
  },

  props: {
    root_tale_object: {
      type:    Object,
      default: null,
    },

    level: {
      type:    Number,
      default: 1,
    },

    type: {
      type:    String,
      default: "COMMENT",
    },

    root_tale_id: {
      type:    Number,
      default: null,
    },

    answer_to_tale_id: {
      type:    Number,
      default: null,
    },

    count_by_answer_to_tale_id: {
      type:    Number,
      default: 0,
    },

    expandedCollapseIds: {
      type:    Array,
      default: () => [],
    },
  },

  emits: ["bv::toggle::collapse", "expandedChanged"],
  data()
  {
    return {
      AlinaStorage,
      ConfigApi,
      CU:                  CurrentUser.obj(),
      registrationAllowed: String(ConfigFrontend.ALINA_FE_MENU_REGISTRATION || "") === "1",
      dConf:               {
        urlFeed:         `${ConfigApi.url_base}/tale/feed`,
        urlTaleUpsert:   `${ConfigApi.url_base}/tale/upsert`,
        urlCommentDel:   `${ConfigApi.url_base}/tale/delete`,
        urlCommentStick: `${ConfigApi.url_base}/tale/StickComment`,
        style:           {
          padding:       "0",
          margin:        "0",
          "margin-left": this.level == 1 ? "0" : "min(5%, 100px)",
          "border-left":
            this.level == 1 ? "#A9ABAD solid 2px" : "#A9ABAD solid 1px",
          /**/
          //"max-width":    this.level == 1 ? '95vw' : '85vw',
          //"max-width":    '80%',
        },

        styleComment: {},
      },

      state: {
        feedsInEdit: [],
      },

      body:                   "",
      feed:                   [],
      pinnedComment:          null,
      dAppliedExpandId:       null,
      dAutoOpenedCollapseIds: [],
      feedPagination:         {
        // Level 1 shows newest first (feed style, page 1);
        // deeper levels are chronological threads opened on their last page.
        pageCurrentNumber: this.level == 1 ? "1" : "last",
        pageSize:          Number(ConfigFrontend.ALINA_FE_AMOUNT_COMMENT_PER_LEVEL) || 10,
        rowsTotal:         0,
        pagesTotal:        0,
      },
    };
  },

  computed: {
    displayedFeed()
    {
      if (!this.pinnedComment)
      {
        return this.feed;
      }

      return [
        this.pinnedComment,
        ...this.feed.filter((comment) => comment.id != this.pinnedComment.id),
      ];
    },

    canPinComments()
    {
      return (
        this.level == 1 &&
        this.CU.ownsOrAdminOrModerator(this.root_tale_object?.owner_id)
      );
    },

    collapseId()
    {
      return `comment-collapse-${this.answer_to_tale_id}`;
    },

    isExpanded()
    {
      return this.level == 3 || this.expandedCollapseIds.includes(this.collapseId);
    },

    // Expand id from the route with Case#1 suppression applied:
    // when highlight targets the root tale itself, expand is ignored.
    qExpand()
    {
      if (this.$route.query.highlight == this.root_tale_id)
      {
        return null;
      }

      return this.$route.query.expand ?? null;
    },

    // a computed getter
    commentsTotal: function()
    {
      let res = 0;

      if (this.feedPagination.rowsTotal)
      {
        res =
          Number(this.feedPagination.rowsTotal) +
          (this.pinnedComment ? 1 : 0);
      }

      if (this.count_by_answer_to_tale_id)
      {
        res = this.count_by_answer_to_tale_id;
      }

      return res;
    },
  },

  watch: {
    // $route(to, from) {
    //   const q = this.$route.query;
    //   if (UtilsData.empty(q.expand)) {
    //     this.feedPagination.pageCurrentNumber = 'last';
    //   }
    //   this.ajaGetComments();
    // },
  },

  mounted()
  {
    this.processQuery();
    this.pageRecalcIframeHeight();
  },

  updated()
  {
    this.processQuery();
    this.pageRecalcIframeHeight();
  },

  methods: {
    refreshExpanded()
    {
      if (this.isExpanded)
      {
        this.ajaGetComments();
      }
    },

    onExpandedChanged(expanded)
    {
      if (expanded)
      {
        UtilsArray.pushIfNotAlready(
          this.AlinaStorage.Comment.expanded,
          this.collapseId,
        );
      }
      else
      {
        UtilsArray.elRemoveByValue(
          this.AlinaStorage.Comment.expanded,
          this.collapseId,
        );
      }

      this.$emit("expandedChanged", {
        collapseId: this.collapseId,
        expanded,
      });
    },

    ajaGetComments(more = false)
    {
      // #####
      let GET = {};

      // Thread style: chronological replies inside one comment.
      if (this.level > 1)
      {
        GET.thread = 1;
      }

      // #####
      AjaxAlina.newInst({
        method:    "GET",
        getParams: GET,
        url:       `${this.dConf.urlFeed}/${this.feedPagination.pageSize}/${this.feedPagination.pageCurrentNumber}/${this.answer_to_tale_id}`,
        onDone:    (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            if (more)
            {
              UtilsArray.vueSensitiveConcat(this.feed, aja.respBody.data.tale);
            }
            else
            {
              this.feed = [];
              this.feed = aja.respBody.data.tale;
            }

            this.pinnedComment  =
              this.level == 1
                ? (aja.respBody.meta.pinned_comment ?? null)
                : null;
            this.feedPagination = aja.respBody.meta.tale;
          }

          this.pageRecalcIframeHeight();
        },
      }).go();
    },

    ajaCommentAdd(event)
    {
      if (UtilsStr.stripHTML(this.body) === "")
      {
        return;
      }

      const _t = this;
      AjaxAlina.newInst({
        method:     "POST",
        url:        this.dConf.urlTaleUpsert,
        enctype:    "application/json",
        postParams: {
          level:             this.level,
          root_tale_id:      this.root_tale_id,
          answer_to_tale_id: this.answer_to_tale_id,
          type:              this.type,
          body:              this.body,
          form_id:           "actionCommentAdd",
        },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            if (this.level == 1)
            {
              _t.feed.unshift(aja.respBody.data);
            }
            else
            {
              _t.feed.push(aja.respBody.data);
            }

            ++_t.feedPagination.rowsTotal;
            this.body = "";
          }

          this.pageRecalcIframeHeight();
        },
      }).go();
    },

    pageChange(pageSize, pageCurrentNumber)
    {
      this.feedPagination.pageSize          = pageSize;
      this.feedPagination.pageCurrentNumber = pageCurrentNumber;
      this.ajaGetComments();
    },

    onClickMore(pageSize, pageCurrentNumber)
    {
      this.feedPagination.pageSize          = pageSize;
      this.feedPagination.pageCurrentNumber = pageCurrentNumber;
      this.ajaGetComments(true);
    },

    onClickAll(pageSize, pageCurrentNumber)
    {
      this.feedPagination.pageSize          = pageSize;
      this.feedPagination.pageCurrentNumber = pageCurrentNumber;
      this.ajaGetComments(false);
    },

    toggleCommentEditMode(comment)
    {
      if (!this.state.feedsInEdit.includes(comment.id))
      {
        comment.bodyPrevious = comment.body;
        this.state.feedsInEdit.push(comment.id);
      }
      else
      {
        UtilsArray.elRemoveByValue(this.state.feedsInEdit, comment.id);
      }
    },

    ajaCommentSave(comment)
    {
      if (UtilsStr.stripHTML(comment.body) === "")
      {
        return;
      }

      comment.form_id = "actionUpsert";
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${this.dConf.urlTaleUpsert}/${comment.id}`,
        postParams: comment,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.toggleCommentEditMode(comment);
          }

          this.pageRecalcIframeHeight();
        },
      }).go();
    },

    commentCancelEdit(comment)
    {
      comment.body = comment.bodyPrevious;
      this.toggleCommentEditMode(comment);
    },

    ajaDeleteComment(comment)
    {
      if (!confirm("Are you sure?"))
      {
        return;
      }

      comment.form_id = "actionDelete";
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${this.dConf.urlCommentDel}/${comment.id}`,
        postParams: comment,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.ajaGetComments();
          }

          this.pageRecalcIframeHeight();
        },
      }).go();
    },

    ajaSetCommentPinned(comment, isSticked)
    {
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${this.dConf.urlCommentStick}/${comment.id}`,
        postParams: {
          is_sticked: Number(isSticked) === 1 ? 1 : 0,
          form_id:    "actionStickComment",
        },

        onDone: () =>
        {
          this.ajaGetComments();
          this.pageRecalcIframeHeight();
        },
      }).go();
    },

    onExpandCommentList(collapseId)
    {
      UtilsArray.pushIfNotAlready(
        this.AlinaStorage.Comment.expanded,
        collapseId
      );
      this.ajaGetComments();
    },

    processQuery()
    {
      const expandId = this.qExpand;

      // The route query applies once per target: manual collapsing afterwards
      // must win over the automatic opening. A changed expand target re-arms it.
      if (this.dAppliedExpandId !== expandId)
      {
        this.dAppliedExpandId       = expandId;
        this.dAutoOpenedCollapseIds = [];
      }

      if (!expandId)
      {
        return;
      }

      this.openCollapse(`comment-collapse-${this.root_tale_id}`);

      //#####
      this.displayedFeed.forEach((e) =>
      {
        if (e.id == expandId)
        {
          this.openCollapse(`comment-collapse-${expandId}`);
        }
      });
    },

    // bootstrap-vue-next knows no global bv::toggle events: a collapse opens
    // through its model-value, so widen the expanded state and let reactivity
    // open it; the modelValue change fires @show which loads the feed.
    openCollapse(collapseId)
    {
      if (this.dAutoOpenedCollapseIds.includes(collapseId))
      {
        return;
      }

      this.dAutoOpenedCollapseIds.push(collapseId);
      this.$emit("expandedChanged", { collapseId, expanded: true });
      UtilsArray.pushIfNotAlready(this.AlinaStorage.Comment.expanded, collapseId);
    },

    pageRecalcIframeHeight()
    {
      const iframeClassName    = `AlinaIframe-tale-${this.root_tale_id}`;
      const heightRefClassName = `alina-tale-id-${this.root_tale_id}`;
      AlinaPageGlobalAnalyzer.pageRecalcIframeHeight(
        iframeClassName,
        heightRefClassName
      );
    },

    flagNewCommentAvailable()
    {
      if (!this.CU.isLoggedIn())
      {
        return false;
      }

      if (
        !this.isExpanded
      )
      {
        return false;
      }

      if (this.CU.ownsOrAdminOrModerator(this.root_tale_object.owner_id))
      {
        return true;
      }

      if (this.root_tale_object?.is_comment_for_owner == 1)
      {
        return false;
      }

      if (this.root_tale_object?.is_comment_denied == 0)
      {
        return true;
      }

      return false;
    },
  },
};
</script>

<style scoped lang="scss">
.comment-collapse-toggle {
  outline: none !important;
  border: .5px solid #777 !important;
  border-left: 0 !important;
  border-radius: 0 4px 4px 0 !important;
}

.single-comment {
  background-color: #222;
  border-radius: 5%;
  padding: 10px 2px;
}

.pinned-comment {
  background-color: #120133;
}

// Feed style (level 1): the new-comment editor goes on top of the list.
// The wrapper div is CmpComment's own element: bootstrap-vue-next's BCollapse
// drops externally bound classes and scope ids from its root, so styles
// cannot hang on that element.
.comment-collapse-content-feed {
  display: flex;
  flex-direction: column;
}

.comment-collapse-content-feed .new-comment-region {
  order: -1;
}

</style>

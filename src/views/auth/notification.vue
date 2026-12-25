<template>
  <div
    class="notification-page"
  >
    <div
      v-if="feed.length == 0"
      class="notification-empty"
    >
      List is empty
    </div>
    <div
      v-if="feed.length > 0"
      class="notification-content"
    >
      <div
        class="notification-pagination"
      >
        <Paginator
          class="notification-paginator"
          :pageCurrentNumber="parseInt(feedPagination.pageCurrentNumber)"
          :pageSize="parseInt(feedPagination.pageSize)"
          :rowsTotal="parseInt(feedPagination.rowsTotal)"
          :pagesTotal="parseInt(feedPagination.pagesTotal)"
          :onClickPage="pageChange"
        />
      </div>

      <div
        class="notification-toolbar"
      >
        <CmpInput
          :modelValue="$t('TXT_DELETE_ALL')"
          modeEdit
          type="button"
          fitContent
          class="a-shared-btn-danger"
          @click="ajaDeleteAll"
        />
      </div>

      <article
        v-for="(item, index) in feed"
        :key="item.id"
        class="notification-item"
        :class="{
          'ishown': item.is_shown
        }"
      >
        <div
          class="notification-avatar"
        >
          <CmpUserAvatar
            :userId="item.from_id"
            :userFirstName="item.from_firstname"
            :userLastName="item.from_lastname"
            :emblemUrl="item.from_emblem"
            emblemWidth="50px"
          />
        </div>

        <div
          class="notification-main"
        >
          <router-link
            v-if="item.link"
            :to="txtUrl(item)"
            class="a-shared-btn a-shared-btn-primary notification-target"
          >
            {{ $t(item.txt) }}
          </router-link>
          <span
            v-else
            class="a-shared-btn notification-target"
          >
            {{ item.txt }}
          </span>
        </div>

        <div
          class="notification-meta"
        >
          <time
            class="notification-date"
          >
            {{ UtilsDate.fromUnixToDateTime(item.created_at) }}
          </time>
          <div
            class="notification-actions"
          >
            <CmpInput
              :modelValue="$t('i_delete')"
              modeEdit
              type="button"
              fitContent
              class="notification-delete a-shared-btn-icon"
              :aria-label="$t('i_delete')"
              @click="ajaDeleteItem(item.id, index)"
            />
          </div>
        </div>
      </article>

      <div
        class="notification-pagination notification-pagination-bottom"
      >
        <Paginator
          class="notification-paginator"
          :pageCurrentNumber="parseInt(feedPagination.pageCurrentNumber)"
          :pageSize="parseInt(feedPagination.pageSize)"
          :rowsTotal="parseInt(feedPagination.rowsTotal)"
          :pagesTotal="parseInt(feedPagination.pagesTotal)"
          :onClickPage="pageChange"
        />
      </div>
    </div>
  </div>
</template>
<!--##################################################-->
<!--##################################################-->
<!--##################################################-->
<script>
import ConfigApi     from "@/configs/ConfigApi";
import AjaxAlina     from "@/services/AjaxAlina";
import CurrentUser   from "@/services/CurrentUser";
import Paginator     from "@/components/_elements/CmpPaginator.vue";
import CmpInput      from "@/components/_elements/CmpInput.vue";
import CmpUserAvatar from "@/components/_elements/CmpUserAvatar.vue";
import UtilsArray    from "@/Utils/UtilsArray";
import UtilsDate     from "../../Utils/UtilsDate";
//#####
export default {
  name:       "Notification",
  components: {
    Paginator,
    CmpInput,
    CmpUserAvatar,
  },

  props: {
    // #####
    queryProps: {
      type:    Object,
      default: () => ({}),
    },
  },

  data()
  {
    return {
      ConfigApi: ConfigApi,
      CU:        CurrentUser.obj(),
      options:   {
        urlFeed:        `${ConfigApi.url_base}/notification/SelectListLatest`,
        urlMarkAsShown: `${ConfigApi.url_base}/notification/MarkAsShownEarlierThan`,
        urlDelete:      `${ConfigApi.url_base}/notification/Delete`,
        urlDeleteAll:   `${ConfigApi.url_base}/notification/Delete`,
      },

      queryData: {},

      feed:           [],
      feedPagination: {
        pageCurrentNumber: 1,
        pageSize:          10,
        rowsTotal:         0,
        pagesTotal:        0,
      },
    }
  },

  computed: {
    UtilsDate()
    {
      return UtilsDate
    }
  },

  watch: {
    $route(to, from)
    {
      //
    }
  },

  //##################################################
  created()
  {
    this.ajaGetFeed();
  },

  //##################################################
  methods: {
    //##################################################
    ajaGetFeed()
    {
      AjaxAlina.newInst({
        method:    'GET',
        url:       `${this.options.urlFeed}/${this.feedPagination.pageSize}/${this.feedPagination.pageCurrentNumber}`,
        getParams: { ...{}, ...this.queryProps, ...this.$route.query },

        onDone: (aja) =>
        {
          //UtilsArray.vueSensitiveConcat(this.feed, aja.respBody.data.tale);
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.feed           = aja.respBody.data;
            this.feedPagination = aja.respBody.meta.notification;

            if (this.feed && this.feed[0])
            {
              this.ajaMarkAsShown();
            }
          }

          window.scrollTo(0, 0);
        }
      })
        .go();
    },

    ajaMarkAsShown()
    {
      const latest = this.feed[0].created_at;
      AjaxAlina.newInst({
        method: 'GET',
        url:    `${this.options.urlMarkAsShown}/${latest}`,
        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.CU.attributes.count_notifications = 0;
          }
        }
      })
        .go();
    },

    ajaDeleteItem(id, index)
    {
      AjaxAlina.newInst({
        method:     'POST',
        url:        `${this.options.urlDelete}/${id}`,
        postParams: { form_id: "actionDelete" },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            UtilsArray.elRemoveByIndex(this.feed, index);

            if (this.feed.length == 0)
            {
              let pageCurrentNumber =
                this.feedPagination.pageCurrentNumber - 1;

              if (pageCurrentNumber > 0)
              {
                this.feedPagination.pageCurrentNumber = pageCurrentNumber;
              }
              else
              {
                this.feedPagination.pageCurrentNumber = 1;
              }

              this.ajaGetFeed();
            }
          }
        }
      })
        .go();
    },

    ajaDeleteAll()
    {
      if (!confirm("Are you sure?")) { return; }

      AjaxAlina.newInst({
        method:     'POST',
        url:        `${this.options.urlDeleteAll}`,
        postParams: { form_id: "actionDeleteAll" },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            this.feed = [];
          }
        }
      })
        .go();
    },

    //##################################################
    pageChange(pageSize, pageCurrentNumber)
    {
      this.feedPagination.pageSize          = pageSize;
      this.feedPagination.pageCurrentNumber = pageCurrentNumber;
      this.ajaGetFeed();
    },

    //##################################################
    txtUrl(item)
    {
      return item.link;
      // let res = [];
      // res.push(`/tale/upsert/${item.id_root}`);
      // res.push(`?`);
      // res.push(`highlight=${item.id_highlight}`);
      // res.push(`&`);
      // res.push(`expand=${item.id_answer}`);
      // return res.join('');
    }

    //##################################################
  }
};
</script>
<!--##################################################-->
<style>
.notification-page {
  width: min(96vw, 1000px);
  margin: 3mm auto;
}

.notification-content {
  display: flex;
  flex-direction: column;
  gap: 3mm;
}

.notification-empty {
  padding: 10mm 3mm;
  text-align: center;
}

.notification-pagination {
  display: block;
  width: 100%;
}

.notification-pagination :deep(.alina-paginator) {
  width: 100%;
  max-width: 100%;
}

.notification-pagination-bottom {
  margin-top: 3mm;
}

.notification-toolbar {
  display: flex;
  justify-content: flex-start;
}

.notification-item {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: 3mm;
  min-width: 0;
  padding: 3mm;
  border: 1px solid #666;
  border-radius: 20px;
  background: #222;
}

.notification-avatar {
  min-width: 0;
}

.notification-avatar :deep(.UserAvatar) {
  width: max-content;
}

.notification-avatar :deep(.UserAvatar > .row) {
  display: block;
}

.notification-avatar :deep(.UserAvatar .col) {
  width: auto;
}

.notification-avatar :deep(.alina-user-avatar-wrapper) {
  display: inline-flex;
  align-items: center;
  padding: 0 !important;
}

.notification-main {
  min-width: 0;
}

.notification-meta {
  display: flex;
  grid-column: 2;
  align-items: center;
  justify-content: flex-end;
  gap: 3mm;
  min-width: 0;
}

.notification-target {
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  height: auto !important;
  min-height: 9mm !important;
  max-height: none !important;
  box-sizing: border-box;
  align-items: center;
  white-space: normal;
  overflow-wrap: anywhere;
  text-decoration: none;
}

.notification-date {
  white-space: nowrap;
  color: #c8c8c8;
  font-style: italic;
}

.notification-actions {
  display: flex;
  align-items: center;
}

.notification-delete {
  background: transparent !important;
}

.notification-delete :deep(.a-shared-btn) {
  background-color: #6b2020 !important;
}

.ishown {
  color: gray;
  background-color: #444;
}
</style>

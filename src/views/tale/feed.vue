<template>
  <div
    class="container p-0 alina-feed-wrapper"
  >
    <div
      class="alina-feed-start"
    ></div>
    <!--##################################################-->

    <!--##################################################-->
    <!-- region SEARCH -->
    <div
      class="row g-0"
    >
      <div
        class="col"
      >
        <div
          class="feed-search-row mb-3"
        >
          <CmpInput
            :modelValue="$t('i_search')"
            type="button"
            :modeEdit="true"
            fitContent
            @click="search"
          />
          <CmpInput
            v-model="dataGetParams.txt"
            type="text"
            class="feed-search-input"
            aria-label="Search"
            placeholder=""
            :modeEdit="true"
          />
          <CmpInput
            :modelValue="$t('i_backspace_fill')"
            type="button"
            :modeEdit="true"
            fitContent
            @click="searchClear"
          />
        </div>
      </div>
    </div>
    <!-- endregion SEARCH -->
    <!--##################################################-->

    <!--##################################################-->
    <!-- region FEED  -->
    <div
      v-if="feed.length"
    >
      <div
        class="row g-0"
      >
        <div
          class="col mx-auto"
        >
          <!--##################################################-->
          <!-- region PAGINATOR -->
          <CmpPaginator
            :pageCurrentNumber="parseInt(feedPagination.pageCurrentNumber)"
            :pageSize="parseInt(feedPagination.pageSize)"
            :rowsTotal="parseInt(feedPagination.rowsTotal)"
            :pagesTotal="parseInt(feedPagination.pagesTotal)"
            :onClickPage="pageChange"
            class='feed-paginator'
          />
          <!-- endregion PAGINATOR -->
          <!--##################################################-->

          <!-- # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #  -->
          <!-- region WRAPPER TALE-->
          <template
            v-for="(tale, index) in feed"
            :key="tale?.id ?? index"
          >
            <div
              v-if="tale?.id"
              :class="[
                'position-relative',
                'alina-feed-tale',
                `alina-feed-tale-order-${index}`,
                `alina-feed-tale-id-${tale.id}`,
                `divine-shadow`,
              ]"
            >
              <!--##################################################-->
              <!-- region UP DOWN EACH TALE -->
              <div
                v-if="tale.id"
                class="sticky-top"
              >
                <div
                  class="row g-0 text-center alina-feed-up-down mt-3"
                >
                  <div
                    class="col btn btn-sm cursor-pointer"
                    @click="scrollToClassName('alina-feed-start')"
                  >
                    {{ tale.is_sticked ? $t("i_pin") : $t("i_up") + $t("i_up") }}
                  </div>
                  &nbsp;
                  <div
                    class="col btn btn-sm cursor-pointer"
                    @click="scrollToClassName('alina-feed-end')"
                  >
                    {{ $t("i_down") }}{{ $t("i_down") }}
                  </div>
                  &nbsp;
                  <div
                    class="col btn btn-sm cursor-pointer"
                  >
                    <router-link
                      :to="'/tale/upsert/' + tale.id"
                    >{{ $t("i_link") }}</router-link>
                  </div>
                  &nbsp;
                  <div
                    class="col btn btn-sm cursor-pointer"
                    @click="
                      scrollToClassName(`alina-feed-tale-order-${index - 1}`)
                    "
                  >
                    {{ $t("i_up") }}
                  </div>
                  &nbsp;
                  <div
                    class="col btn btn-sm cursor-pointer"
                    @click="
                      scrollToClassName(`alina-feed-tale-order-${index + 1}`)
                    "
                  >
                    {{ $t("i_down") }}
                  </div>
                </div>
              </div>
              <!-- endregion UP DOWN EACH TALE -->
              <!--##################################################-->

              <transition
                name="slide-fade"
              >
                <!-- region ADULT -->
                <div
                  v-if="
                    tale.is_adult_denied == 1 && !feedForceShow.includes(tale.id)
                  "
                  :key="`${tale.id}_1`"
                >
                  <div
                    class="row g-0 mb-5"
                  >
                    <div
                      class="img-wrapper"
                    >
                      <img
                        class="img-responsive"
                        src="@/assets/adult.png"
                      />
                      <div
                        class="img-overlay"
                      >
                        <button
                          class="btn btn-lg w-100 btn-primary"
                          @click="feedForceShow.push(tale.id)"
                        >
                          I am ready to watch dangerous content
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- endregion ADULT -->
                <!-- region TALE -->
                <div
                  v-else
                  :key="`${tale.id}_2`"
                  :class="[
                    {
                      is_draft: tale.is_draft,
                      is_sticked: tale.is_sticked,
                    },
                    'corporate-border-color',
                    !expandedTales[tale.id] ? 'collapsed' : '',
                  ]"
                >
                  <tale_upsert
                    :p-flag-in-feed="true"
                    :p-tale="tale"
                    @deleted="ajaGetFeed"
                    @tale-changed="
                      (newTale) => {
                        handleTaleChanged(newTale, index);
                      }
                    "
                    @mode-edit-changed="
                      ({ taleId, modeEdit }) => {
                        handleModeEditChanged(taleId, modeEdit, index);
                      }
                    "
                  />
                </div>
                <!-- endregion TALE -->
              </transition>
              <div
                v-if="!taleMustBeExpanded(tale)"
                class="text-center position-absolute"
                style="bottom: -15px; width:100%;"
              >
                <button
                  class="btn-secondary position-relative rounded-pill divine-shadow"
                  style="width: 20vw"
                  @click="
                    toggleExpand(tale.id);
                    expandedTales[tale.id]
                      ? () => { }
                      : scrollToClassName(`alina-feed-tale-order-${index}`);
                  "
                >
                  {{ expandedTales[tale.id] ? $t("i_collapse") : $t("i_expand") }}
                </button>
              </div>
            </div>
          </template>
          <!-- endregion WRAPPER TALE-->
          <!-- # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #  -->

          <!--##################################################-->
          <!-- region LAST UPDOWN -->
          <div
            class="sticky-top"
          >
            <div
              class="row g-0 text-center mb-5 alina-feed-up-down"
            >
              <div
                class="col btn btn-secondary cursor-pointer"
                @click="scrollToClassName('alina-feed-start')"
              >
                {{ $t("i_up") }}{{ $t("i_up") }}
              </div>
              &nbsp;
              <div
                class="col btn btn-secondary cursor-pointer"
                @click="
                  scrollToClassName(`alina-feed-tale-order-${feed.length - 1}`)
                "
              >
                {{ $t("i_up") }}
              </div>
            </div>
          </div>
          <!-- endregion LAST UPDOWN -->
          <!--##################################################-->

          <!--##################################################-->
          <!-- region LAST PAGINATOR -->
          <CmpPaginator
            :pageCurrentNumber="parseInt(feedPagination.pageCurrentNumber)"
            :pageSize="parseInt(feedPagination.pageSize)"
            :rowsTotal="parseInt(feedPagination.rowsTotal)"
            :pagesTotal="parseInt(feedPagination.pagesTotal)"
            :onClickPage="pageChange"
            class='feed-paginator'
          />
          <!-- endregion LAST PAGINATOR -->
          <!--##################################################-->
        </div>
      </div>
    </div>
    <!-- endregion FEED -->
    <!--##################################################-->

    <!--##################################################-->
    <div
      class="alina-feed-end"
    ></div>
  </div>
</template>
<script>
import ConfigApi                        from "@/configs/ConfigApi";
import AjaxAlina                        from "@/services/AjaxAlina";
import CmpPaginator                     from "@/components/_elements/CmpPaginator.vue";
import tale_upsert                      from "@/views/tale/upsert.vue";
import {shouldReloadFeedForRouteChange} from "@/services/FeedNavigation";
import CmpInput                         from "@/components/_elements/CmpInput.vue";
import {
  createFeedSessionKey,
  feedDataRevision,
  isPageReload,
  readSessionState,
  writeSessionState,
}                                       from "@/services/FeedSessionState";

export default {
  name: "TaleFeed",

  components: {
    tale_upsert,
    CmpPaginator,
    CmpInput,
  },

  beforeRouteLeave(to, from)
  {
    if (this.routeContext !== "main")
    {
      return;
    }

    this.savedScrollPosition = window.scrollY;
    this.saveSessionState();
  },

  props: {
    // #####
    doShowAuthorInfo: {
      type:    Boolean,
      default: true,
    }, // #####
    queryProps: {
      type:    Object,
      default: () => ({}),
    },

    routeContext: {
      type:    String,
      default: "main",
    },
  },

  data()
  {
    return {
      expandedTales: {},

      ConfigApi: ConfigApi,
      options:   {
        urlFeed: `${ConfigApi.url_base}/tale/feed`,
      },

      dataGetParams: {
        txt: "",
      },

      feed:           [],
      feedPagination: {
        pageCurrentNumber: 1,
        pageSize:          10,
        rowsTotal:         0,
        pagesTotal:        0,
      },

      feedForceShow:       [],
      savedScrollPosition: 0,
      loadedFeedRevision:  0,
      forceFeedRefresh:    false,
    };
  },

  watch: {
    $route(to, from)
    {
      if (shouldReloadFeedForRouteChange(to, from, this.routeContext))
      {
        this.onAddressBarModified({scrollAfterLoad: true});
      }
    },

    "queryProps.owner"(newOwner, oldOwner)
    {
      if (newOwner && newOwner !== oldOwner)
      {
        this.onAddressBarModified({scrollAfterLoad: true});
      }
    },
  },

  created()
  {
    if (this.restoreSessionState())
    {
      this.forceFeedRefresh = isPageReload(window.performance);
    }
    else
    {
      this.loadedFeedRevision = feedDataRevision(sessionStorage);
      this.onAddressBarModified();
    }
  },

  mounted()
  {
    window.addEventListener("pagehide", this.saveSessionState);
    this.refreshFeedIfStale(this.forceFeedRefresh);
  },

  activated()
  {
    this.refreshFeedIfStale(this.forceFeedRefresh);

    if (this.routeContext !== "main")
    {
      return;
    }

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
    sessionKey()
    {
      return createFeedSessionKey(
        this.routeContext,
        this.queryProps.owner ?? null,
        this.$route.query || {},
      );
    },

    saveSessionState()
    {
      if (this.routeContext === "main")
      {
        this.savedScrollPosition = window.scrollY;
      }

      writeSessionState(sessionStorage, this.sessionKey(), {
        dataGetParams:  this.dataGetParams,
        expandedTales:  this.expandedTales,
        feed:           this.feed,
        feedForceShow:  this.feedForceShow,
        feedPagination: this.feedPagination,
        feedRevision:   this.loadedFeedRevision,
        scrollPosition: this.savedScrollPosition,
      });
    },

    restoreSessionState()
    {
      const saved = readSessionState(sessionStorage, this.sessionKey());

      if (!saved || !Array.isArray(saved.feed))
      {
        return false;
      }

      this.dataGetParams       = saved.dataGetParams || {txt: ""};
      this.expandedTales       = saved.expandedTales || {};
      this.feed                = saved.feed;
      this.feedForceShow       = Array.isArray(saved.feedForceShow)
        ? saved.feedForceShow
        : [];
      this.feedPagination      = saved.feedPagination || this.feedPagination;
      this.loadedFeedRevision  = Number(saved.feedRevision) || 0;
      this.savedScrollPosition = Number(saved.scrollPosition) || 0;
      return true;
    },

    refreshFeedIfStale(force = false)
    {
      const currentRevision = feedDataRevision(sessionStorage);
      this.forceFeedRefresh = false;

      if (!force && this.loadedFeedRevision >= currentRevision)
      {
        return;
      }

      this.loadedFeedRevision = currentRevision;
      this.onAddressBarModified();
    },

    taleMustBeExpanded(tale)
    {
      return (tale?.body?.length || 0) < 1000;
    },

    toggleExpand(taleId, forcedValue = null)
    {
      let val = !this.expandedTales[taleId];

      if (forcedValue !== null)
      {
        val = forcedValue;
      }

      this.expandedTales[taleId] = val;
    },

    modifyAddressBar(q = {})
    {
      const path  = this.$route.path;
      const query = {
        ...this.$route.query,
        ...q,
      };
      this.$router
        .push({
          path:  path,
          query: query,
        })
        .catch(() => { });
    },

    onAddressBarModified(options = {})
    {

      this.dataGetParams.txt = Array.isArray(this.$route.query?.txt)
        ? this.$route.query.txt.join(",")
        : this.$route.query?.txt || "";

      this.feedPagination.pageCurrentNumber = Array.isArray(
        this.$route.query?.pageCurrentNumber
      )
        ? 1
        : parseInt(this.$route.query?.pageCurrentNumber || 1, 10);

      this.feedPagination.pageSize = this.$route.query?.pageSize || 10;
      this.ajaGetFeed(options);
    },

    ajaGetFeed(options = {})
    {
      const scrollAfterLoad = options?.scrollAfterLoad === true;

      AjaxAlina.newInst({
        method:    "GET",
        url:       `${this.options.urlFeed}/${this.feedPagination.pageSize}/${this.feedPagination.pageCurrentNumber}`,
        getParams: { ...{}, ...this.queryProps, ...this.$route.query },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            //~example~ UtilsArray.vueSensitiveConcat(this.feed, aja.respBody.data.tale);
            this.feed = aja.respBody.data.tale;

            this.feed.map((tale) =>
            {
              this.toggleExpand(tale?.id, this.taleMustBeExpanded(tale));
            });

            this.feedPagination     = aja.respBody.meta.tale;
            this.loadedFeedRevision = feedDataRevision(sessionStorage);
            this.saveSessionState();

            if (scrollAfterLoad)
            {
              this.$nextTick(() => this.scrollTop());
            }
          }
        },
      }).go();
    },

    pageChange(pageSize, pageCurrentNumber)
    {
      this.feedPagination.pageSize          = pageSize;
      this.feedPagination.pageCurrentNumber = pageCurrentNumber;
      this.modifyAddressBar({
        pageSize:          this.feedPagination.pageSize,
        pageCurrentNumber: this.feedPagination.pageCurrentNumber,
      });
    },

    search()
    {
      this.feedPagination.pageCurrentNumber = 1;
      this.modifyAddressBar({
        pageCurrentNumber: 1,
        txt:               this.dataGetParams.txt,
      });
    },

    searchClear()
    {
      this.feedPagination.pageCurrentNumber = 1;
      this.dataGetParams.txt                = "";
      this.modifyAddressBar({
        pageCurrentNumber: 1,
        txt:               "",
      });
    },

    scrollTop(className = "alina-feed-start")
    {
      this.scrollToClassName("alina-feed-start");
    },

    scrollBottom(className = "alina-feed-end")
    {
      this.scrollToClassName("alina-feed-end");
    },

    scrollToClassName(className = "alina-feed-start")
    {
      const el = this.$el.getElementsByClassName(className)[0];

      if (el)
      {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },

    handleTaleChanged(newTale, index)
    {
      this.feed[index] = newTale;
    },

    handleModeEditChanged(taleId, modeEdit, index)
    {
      if (modeEdit === true)
      {
        this.toggleExpand(taleId, true);
      }
    },

    log(data)
    {
      console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>");
      console.log(data);
    },
  },
};
</script>
<style scoped lang="scss">
.btn.display-3 {
  font-size: 1.5rem;
}

/*region Centered Button*/
.img-wrapper {
  width: 100%;
  position: relative;
}

.img-responsive {
  width: 100%;
  height: auto;
}

.img-overlay {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}

.img-overlay:before {
  content: " ";
  display: block;
  /* adjust 'height' to position overlay content vertically */
  height: 50%;
}

/*endregion Centered Button*/

/**/
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 2.05s ease;
  opacity: 1;
  max-height: 99999px;
}

.slide-fade-enter-from {
  max-height: 0;
  opacity: 0;
}

.slide-fade-leave-to {
  max-height: 0;
  opacity: 0;
}

.alina-feed-tale {
  border-radius: 20px 20px 0 0;
  margin-top: 13vh;
  margin-bottom: 25vh;

  & .alina-feed-up-down {
    z-index: 500;

    & div.btn {
      background-color: #222222ff;
      color: #dddddddd;
    }

    & div.btn:first-child {
      border-radius: 20px 0 0 0;
    }

    & div.btn:last-child {
      border-radius: 0 20px 0 0;
    }
  }

  .collapsed {
    overflow: hidden;
    max-height: 65vh;
  }
}

:global(.alina-flex-vertical-content:has(> .alina-feed-wrapper)) {
  overflow-x: clip;
}

.feed-paginator {
  margin: 15mm 0 !important;
  padding: 1px 3px;
  background-color: #333333;
  border-radius: 20px;
}

.feed-search-row {
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  background-color: #222;
  padding: 1mm;
  border-radius: 5px;

  & *
  {
    border: none !important;
  }
}

.feed-search-row > button {
  flex: 0 0 auto;
}

.feed-search-row > .feed-search-input {
  flex: 1 1 0 !important;
  width: auto;
  max-width: none;
  min-width: 0;
}

.feed-search-input :deep(.a-flex-no-caption),
.feed-search-input :deep(.a-shared-form-interactive-wrapper) {
  width: 100% !important;
  max-width: 100%;
  flex: 1 1 auto;
}
</style>

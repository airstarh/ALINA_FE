<template>
  <div
    class="mt-1 mb-1"
  >
    <div
      v-if="modeEdit"
    >
      <div
        class="row g-0"
      >
        <div
          class="col"
        >
          <CmpInput
            v-model="item.geo_is_map_shown"
            type="checkbox"
            :modeEdit="true"
            :label="$t('Show map')"
            :trueValue="1"
            :false-value="0"
            :checked="item.geo_is_map_shown == 1"
          />
        </div>
      </div>
      <div
        v-if="item.geo_is_map_shown == 1"
        class="row g-0"
      >
        <div
          class="col"
        >
          <a
            href="https://yandex.ru/maps/"
            target="_blank"
            class="btn btn-small btn-primary mt-2 mb-2"
          >
            {{ $t("Pick a point on Yandex Maps.") }}
          </a>
        </div>
      </div>
      <div
        v-if="item.geo_is_map_shown == 1"
        class="row g-0"
      >
        <div
          class="col-lg"
        >
          <div>
            <div
              class="input-group input-group mb-3"
            >
              <!--dtLatLongCSV-->
              <span
                class="input-group-text bg-dark text-light"
              >{{
                $t("dtLatLongCSV")
              }}</span>
              <input
                v-model="dtLatLongCSV"
                type="text"
                class="form-control"
                :placeholder="$t('dtLatLongCSV')"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="item.geo_is_map_shown == 1"
        class="row g-0"
      >
        <div
          class="col-lg"
        >
          <div>
            <div
              class="input-group input-group mb-3"
            >
              <!-- item.geo_latitude -->
              <span
                class="input-group-text bg-dark text-light"
              >{{
                $t("Latitude")
              }}</span>
              <input
                v-model="item.geo_latitude"
                type="text"
                class="form-control"
                :placeholder="$t('Latitude')"
              />
            </div>
          </div>
        </div>
        <div
          class="col-lg"
        >
          <div>
            <div
              class="input-group input-group mb-3"
            >
              <!-- item.geo_longitude -->
              <span
                class="input-group-text bg-dark text-light"
              >{{
                $t("Longitude")
              }}</span>
              <input
                v-model="item.geo_longitude"
                type="text"
                class="form-control"
                :placeholder="$t('Longitude')"
              />
            </div>
          </div>
        </div>
        <div
          class="col-lg"
        >
          <div>
            <div
              class="input-group input-group mb-3"
            >
              <!-- item.geo_zoom -->
              <span
                class="input-group-text bg-dark text-light"
              >{{
                $t("Zoom")
              }}</span>
              <input
                v-model="item.geo_zoom"
                type="text"
                class="form-control"
                :placeholder="$t('Zoom')"
              />
            </div>
          </div>
        </div>
        <div
          class="col-lg"
        >
          <div>
            <div
              class="input-group input-group mb-3"
            >
              <!-- item.geo_map_type -->
              <span
                class="input-group-text bg-dark text-light"
              >{{
                $t("Map type")
              }}</span>
              <select
                v-model="item.geo_map_type"
                class="form-control"
                @change="onTypeChange(item.geo_map_type)"
              >
                <option
                  disabled
                  value=""
                >
                  -
                </option>
                <option>map</option>
                <option>hybrid</option>
                <option>satellite</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
    <yandex-map
      v-if="item.geo_is_map_shown == 1"
      :settings="ConfigApi.YandexMaps"
      :controls="tagYandexMap.controls"
      :coords="[item.geo_latitude, item.geo_longitude]"
      :zoom="item.geo_zoom"
      :scroll-zoom="false"
      style="width: 95%; height: 500px"
      :behaviors="['default']"
      :map-type="item.geo_map_type"
      :cluster-options="{
        1: { clusterDisableClickZoom: false },
      }"
    >
      <ymap-marker
        :marker-id="`yandex_map_${item.id}`"
        marker-type="placemark"
        :coords="[item.geo_latitude, item.geo_longitude]"
        :hint-content="item.header"
        :balloon="{ header: computedMarkerHeader, body: '', footer: '' }"
        :icon="{ color: 'violet', glyph: 'dot' }"
        cluster-name="1"
      />
    </yandex-map>
  </div>
</template>

<script>
import UtilsData               from "@/Utils/UtilsData";
import ConfigApi               from "@/configs/ConfigApi";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";
import CmpInput                from "@/components/_elements/CmpInput.vue";

export default {
  name:       "AlinaYandexMap",
  components: {
    CmpInput,
  },

  props: {
    item: {
      type:    Object,
      default: () =>
      {
        return {
          id:               null,
          header:           "Home",
          body:             "",
          body_txt:         "",
          geo_latitude:     55.798324,
          geo_longitude:    37.618993,
          geo_map_type:     "map",
          geo_zoom:         4,
          geo_is_map_shown: 0,
        };
      },
    },

    modeEdit: {
      type:    Boolean,
      default: true,
    },

    markerUrl: {
      type:    String,
      default: "/",
    },
  },

  data()
  {
    return {
      dtLatLongCSV: "",
      ConfigApi,
      tagYandexMap: {
        controls: [
          "fullscreenControl",
          "geolocationControl",
          "trafficControl",
          "zoomControl",
          "typeSelector",
        ],
      },
    };
  },

  computed: {
    computedMarkerHeader()
    {
      let res = this.item.header;

      if (!UtilsData.empty(this.markerUrl))
      {
        res = `<a href="${this.computedMarkerUrl}">${this.item.header}</a> `;
      }

      return res;
    },

    computedMarkerUrl()
    {
      let res = "/";

      if (this.markerUrl)
      {
        res = this.markerUrl;
      }

      if (this.item.id)
      {
        if (this.item.router_alias)
        {
          res = `${ConfigApi.url_base}/${this.item.router_alias}`;
        }
        else
        {
          res = `${ConfigApi.url_base}/tale/upsert/${this.item.id}`;
        }
      }

      return res;
    },
  },

  watch: {
    // ##################################################
    // # region Lat Lon Smart
    "item.geo_latitude": function ()
    {
      this.mMapLatLonToCSV();
    },

    "item.geo_longitude": function ()
    {
      this.mMapLatLonToCSV();
    },

    dtLatLongCSV: function (newVal)
    {
      let arr = newVal.split(",");

      if (arr[0])
      {
        this.item.geo_latitude = arr[0].trim();
      }
      else
      {
        this.item.geo_latitude = "";
      }

      if (typeof arr[1] !== "undefined")
      {
        this.item.geo_longitude = arr[1].trim();
      }
      else
      {
        this.item.geo_longitude = "";
      }
    }, // # endregion Lat Lon Smart
    // ##################################################
  },

  created()
  {
    this.mMapLatLonToCSV();
    this.pageRecalcIframeHeight();
  },

  methods: {
    // ##################################################
    // # region Lat Lon Smart
    mMapLatLonToCSV()
    {
      let geo_latitude  = this.item.geo_latitude;
      let geo_longitude = this.item.geo_longitude;

      if (!UtilsData.isNumber(geo_latitude))
      {
        geo_latitude = 0;
      }

      if (!UtilsData.isNumber(geo_longitude))
      {
        geo_longitude = 0;
      }

      if (geo_latitude + geo_longitude === 0)
      {
        this.dtLatLongCSV = "";
      }
      else
      {
        this.dtLatLongCSV = `${geo_latitude}, ${geo_longitude}`;
      }
    }, // # endregion Lat Lon Smart
    // ##################################################
    onTypeChange(newValue)
    {
      this.item.geo_is_map_shown = 0;
      this.item.geo_is_map_shown = 1;
      this.pageRecalcIframeHeight();
      this.$forceUpdate();
    },

    pageRecalcIframeHeight()
    {
      const iframeClassName    = `AlinaIframe-tale-${this.item.id}`;
      const heightRefClassName = `alina-tale-id-${this.item.id}`;
      AlinaPageGlobalAnalyzer.pageRecalcIframeHeight(
        iframeClassName,
        heightRefClassName
      );
    },
  },
};
</script>

<style scoped lang="scss"></style>

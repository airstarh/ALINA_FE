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
              <CmpInput
                v-model="dtLatLongCSV"
                :label='$t("dtLatLongCSV")'
                :placeholder='$t("dtLatLongCSV")'
                type="text"
                :modeEdit="true"
                componentDisplay="block"
                label-width="22vw"
                label-align="right"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="item.geo_is_map_shown == 1"
      >
        <!-- item.geo_latitude -->
        <CmpInput
          v-model="item.geo_latitude"
          :label='$t("Latitude")'
          :placeholder="$t('Latitude')"
          type="text"
          :modeEdit="true"
          componentDisplay="block"
          label-width="22vw"
          label-align="right"
        />

        <br />

        <!-- item.geo_longitude -->
        <CmpInput
          v-model="item.geo_longitude"
          :label="$t('Longitude')"
          :placeholder="$t('Longitude')"
          type="text"
          :modeEdit="true"
          componentDisplay="block"
          label-width="22vw"
          label-align="right"
        />

        <br />

        <!-- item.geo_zoom -->
        <CmpInput
          v-model="item.geo_zoom"
          :label="$t('Zoom')"
          :placeholder="$t('Zoom')"
          type="text"
          :modeEdit="true"
          componentDisplay="block"
          label-width="22vw"
          label-align="right"
        />

        <br />

        <CmpSelect
          v-model="item.geo_map_type"
          :label='$t("Map type")'
          :options="[{text:'hybrid', value: 'hybrid'}, {text:'map', value: 'map'}, {text:'satellite', value: 'satellite'}]"
          :modeEdit="true"
          :allowEmpty="true"
          :clearable="false"
          :searchable="false"
          valueKey="value"
          labelKey="text"
          componentDisplay="block"
          label-width="22vw"
          label-align="right"
        />

        <br />
      </div>
    </div>

    <br />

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
import CmpSelect               from "@/components/_elements/CmpSelect/index.vue";

export default {
  name:       "AlinaYandexMap",
  components: {
    CmpInput,
    CmpSelect,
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

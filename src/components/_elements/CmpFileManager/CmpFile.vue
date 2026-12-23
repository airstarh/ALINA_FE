<template>
  <div
    :class="['alina-file', pFileJson.fType, displayMode]"
  >
    <div
      class="icon"
    >
      <video
        v-if="UtilsFS.typeVideo === pFileJson.fType"
        ref="player"
        :src="videoPreviewUrl(fileUrl)"
        controls
        preload="metadata"
        playsinline
        :title="pFileJson.name_human"
      ></video>

      <audio
        v-else-if="UtilsFS.typeAudio === pFileJson.fType"
        ref="player"
        :src="fileUrl"
        controls
        preload="none"
        :title="pFileJson.name_human"
      ></audio>

      <img
        v-else-if="UtilsFS.typeImage === pFileJson.fType"
        :src="fileUrl"
        :alt="pFileJson.name_human"
        :title="pFileJson.name_human"
        @click="popupOpen"
      />

      <a
        v-else
        class="thumbnail"
        :href="fileUrl"
        :title="pFileJson.name_human"
        target="_blank"
        :download="
          flagShowDownLoad(pFileJson.fType) ? pFileJson.name_human : null
        "
        @click="onThumbnailClick"
      >
        <span
          class="file-type-icon"
          :class="{ 'file-type-icon-pdf': UtilsFS.typePdf === pFileJson.fType }"
          aria-hidden="true"
        >{{ $t(UtilsFS.iconTranslationKey(pFileJson.fType, pFileJson.name_fs || pFileJson.name_human)) }}</span>
      </a>
    </div>

    <div
      v-if="showCaption"
      class="text wrap-extreme"
    >
      <CmpInput
        v-if="modeEdit"
        v-model="pFileJson.name_human"
        :maxLength="200"
        modeEdit
        componentDisplay="block"
        :placeholder="$t('File Name')"
      />
      <a
        v-else
        :href="fileUrl"
        :title="pFileJson.name_human"
        target="_blank"
        :download="
          flagShowDownLoad(pFileJson.fType) ? pFileJson.name_human : null
        "
      >
        {{ pFileJson.name_human }}
      </a>
      <span
        class="file-meta"
      >
        <slot
          name="meta-actions"
        />
        <button
          v-if="showDelete"
          type="button"
          class="file-delete-button"
          :title="$t('Delete')"
          :aria-label="$t('Delete')"
          @click="$emit('onDelete', {file: pFileJson, index: fileIndex})"
        >
          {{ $t("i_delete") }}
        </button>
        <small
          v-if="fileSize"
          class="file-size"
        >{{ fileSize }}</small>
        <button
          type="button"
          class="alina-btn-small-default"
          :title="$t('Copy URL')"
          :aria-label="$t('Copy URL')"
          @click="copyFileUrl"
        >
          {{ $t(copied ? 'i_ok' : 'i_copy') }}
        </button>
        <button
          v-if="pFileJson.fType !== UtilsFS.typeImage"
          type="button"
          class="alina-btn-small-default"
          :aria-label="pFileJson.name_human"
          @click="popupOpen"
        >
          {{ $t("i_fullscreen") }}
        </button>
      </span>
      <router-link
        v-if="pFileJson.source_path"
        :to="pFileJson.source_path"
        class="file-source-link"
      >
        {{ sourceLabel }}
      </router-link>
      <span
        v-else-if="pFileJson.source_type"
        class="file-source-link"
      >{{ sourceLabel }}</span>
    </div>
  </div>
</template>

<script>
import UtilsFS           from "@/Utils/UtilsFS";
import {videoPreviewUrl} from "@/Utils/UtilsVideo";
import PopupObj          from "@/services/PopupObj";
import CmpInput          from "@/components/_elements/CmpInput.vue";

export default {
  name: "AlinAFile",

  components: {
    CmpInput,
  },

  props: {
    displayMode: {
      type:      String,
      default:   "horizontal",
      validator: (value) => ["horizontal", "vertical"].includes(value),
    },

    showCaption: {
      type:    Boolean,
      default: true,
    },

    modeEdit: {
      type:    Boolean,
      default: false,
    },

    showDelete: {
      type:    Boolean,
      default: false,
    },

    fileIndex: {
      type:    Number,
      default: -1,
    },

    files: {
      type:    Array,
      default: () => [],
    },

    pFileJson: {
      type:     Object,
      required: false,
      default:  () => ({
        url_path:   "",
        name_human: "",
        fType:      "generic",
      }),
    },

  },

  emits: ["onDelete"],

  data()
  {
    return {
      UtilsFS,
      copied:    false,
      copyTimer: null,
    };
  },

  computed: {
    fileUrl()
    {
      const path = this.pFileJson.url_path;

      if (!path)
      {
        return "";
      }

      const baseUrl = window.location.origin;

      try
      {
        return new URL(path, baseUrl).href;
      }
      catch
      {
        return path;
      }
    },

    fileSize()
    {
      return UtilsFS.formatFileSize(this.pFileJson.size);
    },

    sourceLabel()
    {
      const labels = {tale: 'Tale', comment: 'Comment', user: 'Profile'};
      const label  = this.$t(labels[this.pFileJson.source_type] || this.pFileJson.source_type);
      return `${label} #${this.pFileJson.entity_id}`;
    },
  },

  beforeUnmount()
  {
    clearTimeout(this.copyTimer);
  },

  methods: {
    videoPreviewUrl,

    flagShowDownLoad(fType)
    {
      return (
        UtilsFS.typeImage !== fType &&
        UtilsFS.typePdf !== fType &&
        UtilsFS.typeAudio !== fType &&
        UtilsFS.typeVideo !== fType &&
        UtilsFS.typeText !== fType &&
        UtilsFS.typeWeb !== fType
      );
    },

    popupOpen()
    {
      this.$refs.player?.pause();
      const index = this.files.indexOf(this.pFileJson);
      PopupObj.openGallery(index < 0 ? [this.pFileJson] : this.files, Math.max(0, index));
    },

    onThumbnailClick(event)
    {
      if (
        this.pFileJson.fType !== UtilsFS.typePdf &&
        !UtilsFS.isTextPreviewType(
          this.pFileJson.fType,
          this.pFileJson.name_fs || this.pFileJson.name_human
        )
      )
      {
        return;
      }

      event.preventDefault();
      this.popupOpen();
    },

    async copyFileUrl()
    {
      try
      {
        await navigator.clipboard.writeText(this.fileUrl);
        this.copied = true;
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() =>
        {
          this.copied = false;
        }, 3000);
      }
      catch
      {
        this.copied = false;
      }
    },
  },
};
</script>

<style scoped lang="css">
.icon { position: relative; }

.alina-file.audio .icon { display: flex; align-items: center; }
.alina-file.audio audio { min-width: 0; }
.alina-file.horizontal {
  height: 40vh;
  max-height: 400px;
}

.text {
  display: flex;
  flex-direction: column;
}

.file-meta { display: flex; align-items: center; gap: 3mm; }
.file-size { display: inline-block; }
.file-delete-button { min-width: 2rem; padding: 0 .35rem; border: 1px solid #777; border-radius: .25rem; color: inherit; background: transparent; }
.file-delete-button:hover { background: #444; }
.alina-btn-small-default { min-width: 2rem; padding: 0 .35rem; border: 1px solid #777; border-radius: .25rem; color: inherit; background: transparent; }
.alina-btn-small-default:hover { background: #444; }
.file-source-link { display: block; color: #8fc7ff; font-size: .85rem; }

.alina-file.horizontal.audio,
.alina-file.horizontal.video {
  width: min(90vw, 10cm);
}

.alina-file.vertical {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 2px 2px;
  gap: 0;
  background-color: transparent;
}

.alina-file.vertical.audio,
.alina-file.vertical.video,
.alina-file.vertical.image {
  width: min(98vw, 150mm);
}

.alina-file.vertical .icon {
  width: 100%;
  height: 15mm;
  flex: 0 0 auto;
}

.alina-file.vertical.image .icon,
.alina-file.vertical.video .icon {
  height: auto;
}

.alina-file.vertical audio {
  width: 100%;
  height: 100%;
}

.alina-file.vertical.image img,
.alina-file.vertical video {
  width: 100%;
  height: auto;
  border-radius: 30px;
}

.alina-file.vertical:not(.image):not(.video):not(.audio) {
  display: flex;
  align-items: flex-start;
  gap: 3mm;
}

.alina-file.vertical:not(.image):not(.video):not(.audio) .icon {
  flex: 0 0 17mm;
  width: 17mm;
}

.alina-file.vertical:not(.image):not(.video):not(.audio) .text {
  flex: 1 1 auto;
  min-width: 0;
}

.alina-file :deep(.aInput input[type="text"]) {
  color: inherit;
  background-color: transparent;
}

.thumbnail {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  text-decoration: none;
}

.thumbnail .file-type-icon {
  font-size: 15mm;
  line-height: 1;
  color: white;
}

.horizontal .file-type-icon {
  font-size: min(20vh, 200px);
}

.thumbnail .file-type-icon-pdf {
  color: red;
}
</style>

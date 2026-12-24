<template>
  <div>
    <CmpFileFilter
      v-model="fileNameFilter"
    />

    <div
      class="scrolling-wrapper"
    >
      <div
        v-for="fileEntry in filteredFiles"
        :key="fileEntry.row.id ?? fileEntry.index"
        class="scrolling-item"
        @click="onFileClick($event, pJson, fileEntry.index)"
      >
        <div
          v-if="modeEdit"
          class="text-start"
        >
          <div
            v-if="isCurrentUserAllowedEdit(fileEntry.row)"
            class="file-order-row"
          >
            <CmpFileOrderControls
              :file-order="fileEntry.row.order"
              :file-index="fileEntry.index"
              :file-count="pJson.length"
              :smart-ordering="smartOrdering"
              @on-move="$emit('onMove', $event.index, $event.offset)"
              @on-move-to="$emit('onMoveTo', $event.index, $event.targetIndex)"
            />
            <!-- Individual save is intentionally disabled: files are saved by the top bulk-save button.
            <div class="d-flex mt-3 mb-3" style="gap:5mm;">
              <b-button
                size="sm"
                class="btn a-shared-btn"
                @click="$emit('onChange', row, index)">{{ $t("TXT_SUBMIT") }}
              </b-button>
            </div>
            -->
          </div>
        </div>

        <AlinAFile
          :p-file-json="fileEntry.row"
          :files="pJson"
          :mode-edit="modeEdit && isCurrentUserAllowedEdit(fileEntry.row)"
          :show-delete="isCurrentUserAllowedEdit(fileEntry.row)"
          :file-index="fileEntry.index"
          @on-delete="$emit('onDelete', $event.file, $event.index)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import {onFileClick}           from "../fileClick";
import AlinAFile               from "@/components/_elements/CmpFileManager/CmpFile.vue";
import CmpFileFilter           from "@/components/_elements/CmpFileManager/CmpFileFilter.vue";
import CmpFileOrderControls    from "@/components/_elements/CmpFileManager/CmpFileOrderControls.vue";
import {filterFileEntries}     from "@/components/_elements/CmpFileManager/fileFilter";
import {canEditFile}           from "@/components/_elements/CmpFileManager/filePermissions";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";

export default {
  name:       "CmpScrollHorizon",
  components: {
    AlinAFile,
    CmpFileFilter,
    CmpFileOrderControls,
  },

  props: {
    pJson: {
      type:    Array,
      default: () => [],
    },

    modeEdit: {
      type:    Boolean,
      default: false,
    },

    smartOrdering: {
      type:    Boolean,
      default: true,
    },

  },

  emits: ["onDelete", "onChange", "onMove", "onMoveTo"],

  data()
  {
    return {
      fileNameFilter: "",
    };
  },

  computed: {
    filteredFiles()
    {
      return filterFileEntries(this.pJson, this.fileNameFilter);
    },
  },

  updated()
  {
    AlinaPageGlobalAnalyzer.AlinaAudioPlayer.addAudioEventHandlers();
  },

  methods: {
    onFileClick,
    isCurrentUserAllowedEdit: canEditFile,
  },
};
</script>

<style scoped lang="scss">
.scrolling-wrapper {
  margin-top: 5mm;
  display: flex;
  align-items: stretch;
  justify-content: flex-start;
  align-content: stretch;
  gap: 10px;
  flex-wrap: nowrap;
  overflow-x: auto;

  & .scrolling-item {
    touch-action: manipulation;
    display: flex;
    flex-direction: column;
    gap: 3mm;
    box-sizing: border-box;
    overflow: hidden;
    min-width: min(90vw, 10cm);
    flex: 0 0 min(90vw, 10cm);
    padding: 3mm;
    background: #000;
    border: #777 solid 1px;
    border-radius: 10px;

    & > :deep(.alina-file) {
      width: 100%;
      max-width: 100%;
      min-width: 0;
    }
  }
}

.file-order-row {
  flex: 0 0 auto;
}

</style>

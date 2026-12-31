<template>
  <div
    v-if="modeEdit || dArrFiles.length > 0 || dOwnLength > 0"
    class="mt-3 mb-3"
  >
    <div
      v-if="videoUploadActive"
      class="alert alert-warning text-center p-4"
      role="status"
    >
      <div>{{ $t("Video file is up to load. Do not leave the page.") }}</div>
      <div
        class="mt-2"
      >
        {{ videoJobProgress }}%
      </div>
    </div>

    <div
      v-else
    >
      <div
        class="a-shared-form-actions"
      >
        <CmpInput
          :modelValue="attachedFilesLabel"
          modeEdit
          type="button"
          fitContent
          @click="toggleFiles"
        />

        <CmpInput
          v-if="dOwnLength && CurrentUser.ownsOrAdminOrModerator(owner_id) && dArrFiles.length > 0"
          :modelValue="dModeEdit ? $t('i_undo') : $t('i_edit')"
          modeEdit
          type="button"
          fitContent
          @click="toggleEditMode"
        />

        <CmpInput
          v-if="dModeEdit && dArrFiles.length > 0"
          :modelValue="$t('i_ok')"
          modeEdit
          type="button"
          fitContent
          @click="saveFiles"
        />

        <CmpInput
          v-if="dArrFiles.length > 0 && CurrentUser.ownsOrAdminOrModerator(owner_id)"
          :modelValue="$t('i_delete')"
          modeEdit
          type="button"
          fitContent
          :title="$t('Delete')"
          :aria-label="$t('Delete')"
          @click="onDeleteAll"
        />

        <CmpInput
          v-if="dArrFiles.length > 1"
          :modelValue="$t(sortByName ? 'i_sort_numeric_down' : 'i_sort_alpha_down')"
          modeEdit
          type="button"
          fitContent
          :title="$t(sortByName ? 'Sort by file order' : 'Sort by name')"
          :aria-label="$t(sortByName ? 'Sort by file order' : 'Sort by name')"
          @click="toggleSortByName"
        />

        <CmpInput
          v-if="dOwnLength && dArrFiles.length > 0"
          :modelValue="viewMode === 'horizontal' ? $t('i_list_ul') : $t('i_layout_three_columns')"
          modeEdit
          type="button"
          fitContent
          :title="viewMode === 'horizontal' ? 'Vertical view' : 'Horizontal view'"
          :aria-label="viewMode === 'horizontal' ? 'Vertical view' : 'Horizontal view'"
          @click="toggleViewMode"
        />
      </div>

      <b-collapse
        :id="`f-${entity_id}`"
        :model-value="dExpanded"
        class="mt-3"
        @update:model-value="onExpandedChanged"
        @show="onShow"
        @hide="onHide"
      >
        <div
          class="d-flex justify-content-center"
        >
          <CmpInput
            v-if="!loadByOwner && !fileLimitReached"
            type="file"
            :modeEdit="dModeEdit"
            accept="*/*"
            :multiple="true"
            :idNameKey="ConfigApi.ALINA_FILE_UPLOAD_KEY"
            :label="$t('Upload')"
            @change="onChangeFileField"
          />
        </div>
        <CmpScrollHorizon
          v-if="viewMode === 'horizontal'"
          :pJson="dArrFilesDisplay"
          :modeEdit="dModeEdit"
          :smartOrdering="smartOrderingEnabled && !sortByName"
          @on-delete="onDelete"
          @on-change="onChange"
          @on-move="onMove"
          @on-move-to="onMoveTo"
        />
        <CmpScrollVertical
          v-else
          :pJson="dArrFilesDisplay"
          :modeEdit="dModeEdit"
          :smartOrdering="smartOrderingEnabled && !sortByName"
          @on-delete="onDelete"
          @on-change="onChange"
          @on-move="onMove"
          @on-move-to="onMoveTo"
        />
      </b-collapse>
    </div>
  </div>
</template>

<script>
import CmpScrollHorizon        from "@/components/_elements/CmpFileManager/CmpScrollHorizon/index.vue";
import CmpScrollVertical       from "@/components/_elements/CmpFileManager/CmpScrollVertical/index.vue";
import ConfigApi               from "@/configs/ConfigApi";
import AjaxAlina               from "@/services/AjaxAlina";
import UtilsArray              from "@/Utils/UtilsArray";
import CurrentUser             from "@/services/CurrentUser";
import UtilsData               from "@/Utils/UtilsData";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";
import UtilsFS                 from "@/Utils/UtilsFS";
import CmpInput                from "@/components/_elements/CmpInput.vue";
import MessagesObj             from "@/services/MessagesObj";
import {
  FileJobSocket,
  FileUploadNavigationLock,
  partitionUploadFiles,
}                              from "@/services/FileJobUpload";

export default {
  name: "AlinaFileUploader",

  components: {
    CmpInput,
    CmpScrollHorizon,
    CmpScrollVertical,
  },

  props: {
    entity_id: {
      type:    Number,
      default: CurrentUser.obj().attributes.id,
    },

    entity_table: {
      type:    String,
      default: "user",
    },

    owner_id: {
      type:    Number,
      default: null,
    },

    container: {
      type:    String,
      default: "FILE",
    },

    root_id: {
      type:    Number,
      default: null,
    },

    parent_id: {
      type:    Number,
      default: null,
    },

    level: {
      type:    Number,
      default: 1,
    },

    order: {
      default: 0,
    },

    pArrFiles: {
      type: Array,
      default()
      {
        return [];
      },
    },

    modeEdit: {
      type:    Boolean,
      default: true,
    },

    ownLength: {
      type:    Number,
      default: 0,
    },

    // Maximum attached files for the Entity. -1 means unlimited.
    maxFiles: {
      type:    Number,
      default: -1,
    },

    expanded: {
      type:    Boolean,
      default: false,
    },

    loadByOwner: {
      type:    Boolean,
      default: false,
    },

    smartOrdering: {
      type:    [Boolean, Number],
      default: true,
    },

    videoUploadAllowed: {
      type:    Boolean,
      default: true,
    },
  },

  emits: ["update:expanded"],

  data()
  {
    return {
      CurrentUser: CurrentUser.obj(),
      dConf:       {
        urlFileUpload:      `${ConfigApi.url_base}/FileUpload`,
        urlFileDelete:      `${ConfigApi.url_base}/FileUpload/delete`,
        urlFileDeleteBulk:  `${ConfigApi.url_base}/FileUpload/deleteBulk`,
        urlFileUpdate:      `${ConfigApi.url_base}/AdminDbManager/EditRow`,
        urlFileUpdateBulk:  `${ConfigApi.url_base}/AdminDbManager/UpdateBulk`,
        urlGetFiles:        `${ConfigApi.url_base}/FileUpload/getFiles`,
        urlGetFilesByOwner: `${ConfigApi.url_base}/FileUpload/getFilesByOwner`,
      },

      ConfigApi,
      dArrFiles:         [],
      dJustUploadedIds:  new Set(),
      dJustRenewedIds:   new Set(),
      dOwnLength:        this.ownLength,
      dModeEdit:         this.modeEdit,
      dExpanded:         this.expanded,
      viewMode:          "vertical",
      sortByName:        false,
      videoUploadActive: false,
      videoJobProgress:  0,
      fileJobSocket:     null,
      navigationLock:    null,
    };
  },

  computed: {
    smartOrderingEnabled()
    {
      return !this.loadByOwner && Boolean(this.smartOrdering);
    },

    dArrFilesDisplay()
    {
      if (!this.sortByName)
      {
        return this.dArrFiles;
      }

      // View-only arrangement: dArrFiles keeps the real file.order sequence,
      // so saving while name-sorted cannot rewrite the stored order.
      return [...this.dArrFiles].sort((a, b) =>
        String(a?.name_human ?? "").localeCompare(String(b?.name_human ?? ""))
      );
    },

    attachedFilesLabel()
    {
      const count = this.dOwnLength > 0 ? ` ${this.dOwnLength}` : "";
      return `${this.$t("i_file")} ${this.$t("Attached files")}${count}`;
    },

    fileLimitReached()
    {
      return this.maxFiles >= 0 && this.dArrFiles.length >= this.maxFiles;
    },
  },

  watch: {
    expanded(newValue)
    {
      this.dExpanded = newValue;
    },

    modeEdit(newValue)
    {
      return (this.dModeEdit = newValue);
    },

    ownLength(newValue)
    {
      this.dOwnLength = newValue;
    },
  },

  created()
  {
    this.mergePropsAndData();
    this.loopFiles();
  },

  updated()
  {
    this.pageRecalcIframeHeight();
  },

  beforeUnmount()
  {
    this.fileJobSocket?.stop();
    this.navigationLock?.stop();
  },

  methods: {
    toggleFiles()
    {
      this.onExpandedChanged(!this.dExpanded);
    },

    onExpandedChanged(expanded)
    {
      this.dExpanded = expanded;
      this.$emit("update:expanded", expanded);
    },

    toggleViewMode()
    {
      this.viewMode = this.viewMode === "horizontal" ? "vertical" : "horizontal";
      this.$nextTick(this.pageRecalcIframeHeight);
    },

    toggleSortByName()
    {
      this.sortByName = !this.sortByName;
      this.$nextTick(this.pageRecalcIframeHeight);
    },

    toggleEditMode()
    {
      if (this.dModeEdit)
      {
        this.dModeEdit = false;
        return;
      }

      this.dModeEdit = true;

      if (this.smartOrderingEnabled)
      {
        this.normalizeFileOrders();
        this.onChangeBulk(this.dArrFiles, true);
      }
    },

    normalizeFileOrders()
    {
      this.dArrFiles.forEach((file, index) =>
      {
        file.order = index + 1;
      });
    },

    saveFiles()
    {
      this.onChangeBulk(this.dArrFiles);
    },

    onMove(index, offset)
    {
      if (!this.smartOrderingEnabled)
      {
        return;
      }

      const targetIndex = index + offset;

      if (targetIndex < 0 || targetIndex >= this.dArrFiles.length)
      {
        return;
      }

      this.clearJustMarks();
      this.markJustUploaded([this.dArrFiles[index]]);
      UtilsArray.elsSwap(this.dArrFiles, index, targetIndex);
      this.normalizeFileOrders();
      this.$nextTick(this.pageRecalcIframeHeight);
    },

    onMoveTo(index, targetIndex)
    {
      if (
        !this.smartOrderingEnabled
        || index === targetIndex
        || targetIndex < 0
        || targetIndex >= this.dArrFiles.length
      )
      {
        return;
      }

      const step = targetIndex < index ? -1 : 1;

      this.clearJustMarks();
      this.markJustUploaded([this.dArrFiles[index]]);

      for (let currentIndex = index; currentIndex !== targetIndex; currentIndex += step)
      {
        UtilsArray.elsSwap(this.dArrFiles, currentIndex, currentIndex + step);
      }

      this.normalizeFileOrders();
      this.$nextTick(this.pageRecalcIframeHeight);
    },

    loopFiles()
    {
      for (const model of Object.values(this.dArrFiles))
      {
        if (model.hasOwnProperty("name_fs"))
        {
          model.fType = UtilsFS.getType(model.name_fs);
        }
      }
    },

    mergePropsAndData()
    {
      if (!UtilsData.empty(this.pArrFiles))
      {
        UtilsArray.vueSensitiveConcat(this.dArrFiles, this.pArrFiles);
      }
    },

    loadFileList()
    {
      const _t = this;
      AjaxAlina.newInst({
        method: "GET",
        url:    _t.loadByOwner
          ? `${_t.dConf.urlGetFilesByOwner}/${_t.owner_id}`
          : `${_t.dConf.urlGetFiles}/${_t.entity_table}/${_t.entity_id}`,
        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            UtilsArray.clear(_t.dArrFiles);
            UtilsArray.vueSensitiveConcat(_t.dArrFiles, aja.respBody.data);
            _t.dOwnLength = _t.dArrFiles.length;
            _t.loopFiles();
            _t.refreshJustMarks();
            _t.pageRecalcIframeHeight();
          }
        },
      }).go();
    },

    uploadRequest(fileList, url = this.dConf.urlFileUpload)
    {
      return AjaxAlina.newInst({
        method:     "POST",
        url,
        enctype:    "multipart/form-data",
        postParams: {
          entity_id:    this.entity_id,
          entity_table: this.entity_table,
          container:    "FILE",
          root_id:      null,
          parent_id:    null,
          level:        1,
          order:        0,
          form_id:      "actionIndex",
          userfile:     fileList,
        },
      }).go();
    },

    async uploadOrdinaryInBatches(ordinary)
    {
      const batchSize = 10;
      const pauseMs   = 3000;
      let anchorRow   = null;

      for (let offset = 0; offset < ordinary.length; offset += batchSize)
      {
        const batch = ordinary.slice(offset, offset + batchSize);
        let rows    = [];

        try
        {
          rows = this.extractUploadedRows(await this.uploadRequest(batch));
          this.applyOrdinaryUploadBatch(rows, anchorRow);
        }
        catch
        {
          // A failed batch adds nothing; keep uploading the remaining ones.
        }

        if (!anchorRow && rows.length)
        {
          anchorRow = rows[0];
        }

        if (offset + batchSize < ordinary.length)
        {
          await new Promise(resolve => setTimeout(resolve, pauseMs));
        }
      }
    },

    extractUploadedRows(aja)
    {
      if (aja?.respBody?.meta?.alina_response_success != 1) return [];

      const rows = (Array.isArray(aja.respBody.data) ? aja.respBody.data : [])
        .filter(row => row?.id != null);

      // One row per id: selecting the same file twice in one batch returns
      // the same DB row for both entries.
      return [...new Map(rows.map(row => [row.id, row])).values()];
    },

    applyOrdinaryUploadBatch(rows, anchorRow)
    {
      if (!rows.length) return;

      // Re-uploading a file already attached to this Entity returns the existing
      // row (upload contract: one DB.file row per content + Entity, no second row).
      // Replace the old list entry with the uploaded row instead of duplicating it,
      // otherwise the stale entry re-overwrites renames on the next bulk save.
      const uploadedById = new Map(rows.map(row => [row.id, row]));
      const existedIds   = new Set(
        this.dArrFiles.map(file => file?.id).filter(id => id != null)
      );

      for (let i = this.dArrFiles.length - 1; i >= 0; i--)
      {
        if (uploadedById.has(this.dArrFiles[i]?.id))
        {
          this.dArrFiles.splice(i, 1);
        }
      }

      rows.forEach(row =>
      {
        row.justUploaded = !existedIds.has(row.id);
        row.justRenewed  = existedIds.has(row.id);

        if (existedIds.has(row.id))
        {
          this.dJustRenewedIds.add(row.id);
          this.dJustUploadedIds.delete(row.id);
        }
        else
        {
          this.dJustUploadedIds.add(row.id);
        }
      });

      const anchorIndex = anchorRow ? this.dArrFiles.indexOf(anchorRow) : -1;

      if (anchorIndex >= 0)
      {
        // Preserve the selection order: later batches slot in below earlier ones.
        this.dArrFiles.splice(anchorIndex, 0, ...rows);
      }
      else
      {
        UtilsArray.vueSensitivePrepend(this.dArrFiles, rows);
      }

      this.dOwnLength = this.dArrFiles.length;

      if (this.smartOrderingEnabled) this.normalizeFileOrders();
      this.loopFiles();
    },

    markJustUploaded(rows)
    {
      if (!Array.isArray(rows)) return;

      rows.forEach(row =>
      {
        if (row?.id == null) return;
        this.dJustUploadedIds.add(row.id);
        row.justUploaded = true;
      });
    },

    refreshJustMarks()
    {
      this.dArrFiles.forEach(file =>
      {
        file.justUploaded = this.dJustUploadedIds.has(file.id);
        file.justRenewed  = this.dJustRenewedIds.has(file.id);
      });
    },

    clearJustMarks()
    {
      this.dJustUploadedIds.clear();
      this.dJustRenewedIds.clear();
      this.dArrFiles.forEach(file =>
      {
        delete file.justUploaded;
        delete file.justRenewed;
      });
    },

    clipFilesToFileLimit(fileList)
    {
      const files = Array.from(fileList || []);

      if (this.maxFiles < 0)
      {
        return files;
      }

      const remaining = this.maxFiles - this.dArrFiles.length;

      if (files.length <= remaining)
      {
        return files;
      }

      alert(`File limit reached: maximum ${this.maxFiles} attached files, only ${remaining} of ${files.length} selected files are accepted.`);

      return files.slice(0, remaining);
    },

    async onChangeFileField(fileList)
    {
      fileList = this.clipFilesToFileLimit(fileList);

      if (!fileList.length)
      {
        this.pageRecalcIframeHeight();
        return;
      }

      const {ordinary, videos} = partitionUploadFiles(fileList);

      if (ordinary.length)
      {
        await this.uploadOrdinaryInBatches(ordinary);
      }

      if (!videos.length)
      {
        this.pageRecalcIframeHeight();
        return;
      }

      if (!this.videoUploadAllowed)
      {
        alert("Save tale first then add video file to it.");
        this.pageRecalcIframeHeight();
        return;
      }

      const warning          = this.$t("Video file is up to load. Do not leave the page.");
      this.videoUploadActive = true;
      this.videoJobProgress  = 0;
      this.navigationLock    = new FileUploadNavigationLock({router: this.$router, message: warning});
      this.navigationLock.start();
      try
      {
        for (const video of videos)
        {
          this.videoJobProgress = 0;
          const response        = await this.uploadRequest([video], `${ConfigApi.url_base}/FileUpload/video`);

          if (response?.respBody?.meta?.alina_response_success != 1 || !response?.respBody?.data?.publicId)
          {
            throw new Error();
          }

          this.fileJobSocket = new FileJobSocket({
            baseUrl: ConfigApi.socketBase(ConfigApi.url_base),
            user:    this.CurrentUser,
            onJob:   job => { this.videoJobProgress = Number(job.progress) || 0; },
          });
          await this.fileJobSocket.wait(response.respBody.data.publicId);
          this.fileJobSocket = null;
        }

        this.loadFileList();
      }
      catch (error)
      {
        const message = error?.message;

        MessagesObj.set(message ? {text: message, translate: false} : "Video upload failed.", 3);
      }
      finally
      {
        this.fileJobSocket?.stop();
        this.fileJobSocket = null;
        this.navigationLock?.stop();
        this.navigationLock    = null;
        this.videoUploadActive = false;
        this.pageRecalcIframeHeight();
      }
    },

    onDelete(obj, index)
    {
      // console.log(">>>>>>>>>>>>>>>>>>>>");
      // console.log("xxx");
      // console.log(index);
      // console.log(obj);
      if (!confirm("Are you sure?"))
      {
        return;
      }

      const _t        = this;
      // Emitted indexes follow the displayed arrangement, which may be sorted
      // by name_human; resolve the real dArrFiles position by identity.
      const realIndex = this.dArrFiles.indexOf(obj);
      obj.form_id     = "actionDelete";
      AjaxAlina.newInst({
        method:     "DELETE",
        url:        `${this.dConf.urlFileDelete}/${obj.id}`,
        postParams: obj,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            UtilsArray.elRemoveByIndex(_t.dArrFiles, realIndex);
            _t.dOwnLength = _t.dArrFiles.length;

            if (_t.smartOrderingEnabled && _t.dArrFiles.length > 0)
            {
              _t.normalizeFileOrders();
              _t.onChangeBulk(_t.dArrFiles, true);
            }
          }

          _t.pageRecalcIframeHeight();
        },
      }).go();
    },

    onDeleteAll()
    {
      if (!confirm("Are you sure?"))
      {
        return;
      }

      const _t  = this;
      const ids = this.dArrFiles.map(file => Number(file.id));

      AjaxAlina.newInst({
        method:     "DELETE",
        url:        this.dConf.urlFileDeleteBulk,
        postParams: {
          form_id: "actionDeleteBulk",
          list:    ids,
        },

        onDone: (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            _t.clearJustMarks();
            UtilsArray.clear(_t.dArrFiles);
            _t.dOwnLength = 0;
            _t.dModeEdit  = false;
          }
          else
          {
            _t.loadFileList();
          }

          _t.pageRecalcIframeHeight();
        },
      }).go();
    },

    onChange(obj, index)
    {
      // console.log(">>>>>>>>>>>>>>>>>>>>");
      // console.log("onChange");
      // console.log(index);
      // console.log(obj);
      //return null;
      //if (!confirm("Are you sure?")) {return;}
      const _t    = this;
      obj.form_id = "actionEditRow";
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${this.dConf.urlFileUpdate}/file/${obj.id}`,
        postParams: obj,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            _t.loadFileList();
          }

          _t.pageRecalcIframeHeight();
        },
      }).go();
    },

    onChangeBulk(dArrFiles, remainEditing = false)
    {
      const _t  = this;
      const obj = {};

      if (this.smartOrderingEnabled)
      {
        this.normalizeFileOrders();
      }

      obj.form_id = "actionUpdateBulk";
      obj.list    = dArrFiles.map((file, index) => ({
        ...file,
        order: this.smartOrderingEnabled ? index + 1 : file.order,
      }));
      AjaxAlina.newInst({
        method:     "POST",
        url:        `${this.dConf.urlFileUpdateBulk}/file`,
        postParams: obj,
        onDone:     (aja) =>
        {
          if (aja.respBody.meta.alina_response_success == 1)
          {
            if (!remainEditing)
            {
              _t.clearJustMarks();
              _t.loadFileList();
              _t.dModeEdit = _t.modeEdit;
            }
          }

          _t.pageRecalcIframeHeight();
        },
      }).go();
    },

    onShow()
    {
      this.loadFileList();
    },

    onHide()
    {
      UtilsArray.clear(this.dArrFiles);
    },

    pageRecalcIframeHeight()
    {
      const iframeClassName    = `AlinaIframe-tale-${this.entity_id}`;
      const heightRefClassName = `alina-tale-id-${this.entity_id}`;
      AlinaPageGlobalAnalyzer.pageRecalcIframeHeight(
        iframeClassName,
        heightRefClassName
      );
    },
  },
};
</script>

<style scoped lang="scss"></style>

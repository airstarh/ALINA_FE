import { reactive } from "vue";

const PopupObj = reactive({
  isOn: false,

  files: [],
  index: 0,

  openGallery(files, index)
  {
    this.files = files.map(file => ({
      id:    file.id,
      title: file.name_human,
      name:  file.name_fs || file.name_human,
      type:  file.fType,
      url:   new URL(file.url_path, window.location.origin).href,
    }));
    this.index = index;
    this.item  = this.files[index];
    this.isOn  = true;
  },

  item: {
    id:    null,
    url:   '',
    title: '',
    type:  'generic',
  },
});

export default PopupObj;

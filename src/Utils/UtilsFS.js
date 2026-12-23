export default class UtilsFS
{
  static typeGeneric = "generic";
  static typeImage = "image";
  static typeText = "text";
  static typeTextVector = "text_vector";
  static typeSupercalca = "supercalca";
  static typePresentation = "presentation";
  static typeAudio = "audio";
  static typeVideo = "video";
  static typeWeb = "web";
  static typeArchive = "archive";
  static typePdf = "pdf";
  static typeEmail = "email_message";

  static fType = {
    generic: UtilsFS.typeGeneric,
    txt:     UtilsFS.typeText,
    json:    UtilsFS.typeText,
    doc:     UtilsFS.typeTextVector,
    docx:    UtilsFS.typeTextVector,
    odf:     UtilsFS.typeTextVector,
    xls:     UtilsFS.typeSupercalca,
    xlsx:    UtilsFS.typeSupercalca,
    ppt:     UtilsFS.typePresentation,
    pptx:    UtilsFS.typePresentation,
    key:     UtilsFS.typePresentation,
    msg:     UtilsFS.typeEmail,
    pdf:     UtilsFS.typePdf,
    zip:     UtilsFS.typeArchive,
    rar:     UtilsFS.typeArchive,
    arj:     UtilsFS.typeArchive,
    htm:     UtilsFS.typeWeb,
    html:    UtilsFS.typeWeb,
    aac:     UtilsFS.typeAudio,
    m4p:     UtilsFS.typeAudio,
    mp3:     UtilsFS.typeAudio,
    wav:     UtilsFS.typeAudio,
    mov:     UtilsFS.typeVideo,
    mp4:     UtilsFS.typeVideo,
    webm:    UtilsFS.typeVideo,
    avi:     UtilsFS.typeVideo,
    bmp:     UtilsFS.typeImage,
    png:     UtilsFS.typeImage,
    jpg:     UtilsFS.typeImage,
    jpeg:    UtilsFS.typeImage,
    gif:     UtilsFS.typeImage,
    heic:    UtilsFS.typeImage,
    psd:     UtilsFS.typeImage,
    raw:     UtilsFS.typeImage,
    webp:    UtilsFS.typeImage,
    svg:     UtilsFS.typeImage,
    tiff:    UtilsFS.typeImage,
    cs:      UtilsFS.typeText,
    css:     UtilsFS.typeText,
    csv:     UtilsFS.typeText,
    java:    UtilsFS.typeText,
    js:      UtilsFS.typeText,
    jsx:     UtilsFS.typeText,
    md:      UtilsFS.typeText,
    mdx:     UtilsFS.typeText,
    php:     UtilsFS.typeText,
    py:      UtilsFS.typeText,
    rb:      UtilsFS.typeText,
    sass:    UtilsFS.typeText,
    scss:    UtilsFS.typeText,
    sh:      UtilsFS.typeText,
    sql:     UtilsFS.typeText,
    tsx:     UtilsFS.typeText,
    xml:     UtilsFS.typeText,
    yml:     UtilsFS.typeText,
  };

  static fileTypeIcon = {
    aac:  "i_filetype_aac",
    ai:   "i_filetype_ai",
    bmp:  "i_filetype_bmp",
    cs:   "i_filetype_cs",
    css:  "i_filetype_css",
    csv:  "i_filetype_csv",
    doc:  "i_file_word",
    docx: "i_file_word",
    exe:  "i_filetype_exe",
    gif:  "i_filetype_gif",
    heic: "i_filetype_heic",
    htm:  "i_filetype_html",
    html: "i_filetype_html",
    java: "i_filetype_java",
    jpg:  "i_filetype_jpg",
    jpeg: "i_filetype_jpg",
    js:   "i_filetype_js",
    jsx:  "i_filetype_jsx",
    key:  "i_filetype_key",
    m4p:  "i_filetype_m4p",
    md:   "i_filetype_md",
    mdx:  "i_filetype_mdx",
    mov:  "i_filetype_mov",
    mp3:  "i_filetype_mp3",
    mp4:  "i_filetype_mp4",
    odf:  "i_file_word",
    otf:  "i_filetype_otf",
    pdf:  "i_pdf",
    php:  "i_filetype_php",
    png:  "i_filetype_png",
    ppt:  "i_file_pptx",
    pptx: "i_file_pptx",
    psd:  "i_filetype_psd",
    py:   "i_filetype_py",
    raw:  "i_filetype_raw",
    rb:   "i_filetype_rb",
    sass: "i_filetype_sass",
    scss: "i_filetype_scss",
    sh:   "i_filetype_sh",
    svg:  "i_filetype_svg",
    tiff: "i_filetype_tiff",
    tsx:  "i_filetype_tsx",
    ttf:  "i_filetype_ttf",
    txt:  "i_filetype_txt",
    wav:  "i_filetype_wav",
    webm: "i_file_play",
    avi:  "i_file_play",
    webp: "i_file_image",
    woff: "i_filetype_woff",
    xls:  "i_file_excel",
    xlsx: "i_file_excel",
    xml:  "i_filetype_xml",
    yml:  "i_filetype_yml",
    json: "i_filetype_json",
    sql:  "i_filetype_sql",
    zip:  "i_file_zip",
    rar:  "i_file_zip",
    arj:  "i_file_zip",
    msg:  "i_file_post",
  };

  static textPreviewExtensions = new Set([
    "cs", "css", "csv", "htm", "html", "java", "js", "jsx", "json",
    "md", "mdx", "php", "py", "rb", "sass", "scss", "sh", "sql",
    "tsx", "txt", "xml", "yml",
  ]);

  static ext(strFileName)
  {
    return strFileName.split(".").pop().toLowerCase();
  }

  static getType(strFileName)
  {
    const ext = UtilsFS.ext(strFileName);

    if (UtilsFS.fType.hasOwnProperty(ext))
    {
      return UtilsFS.fType[ext];
    }

    return UtilsFS.fType.generic;
  }

  static iconTranslationKey(fType, strFileName = "")
  {
    const extensionIcon = UtilsFS.fileTypeIcon[UtilsFS.ext(strFileName)];

    if (extensionIcon)
    {
      return extensionIcon;
    }

    return {
      [UtilsFS.typeGeneric]:      "i_file",
      [UtilsFS.typeImage]:        "i_file_image",
      [UtilsFS.typeText]:         "i_file_text",
      [UtilsFS.typeTextVector]:   "i_file_word",
      [UtilsFS.typeSupercalca]:   "i_file_excel",
      [UtilsFS.typePresentation]: "i_file_pptx",
      [UtilsFS.typeAudio]:        "i_file_music",
      [UtilsFS.typeVideo]:        "i_file_play",
      [UtilsFS.typeWeb]:          "i_file_code",
      [UtilsFS.typeArchive]:      "i_file_zip",
      [UtilsFS.typePdf]:          "i_pdf",
      [UtilsFS.typeEmail]:        "i_file_post",
    }[fType] || "i_file";
  }

  static isTextPreviewType(fType, strFileName = "")
  {
    return (
      fType === UtilsFS.typeText ||
      fType === UtilsFS.typeWeb ||
      UtilsFS.textPreviewExtensions.has(UtilsFS.ext(strFileName))
    );
  }

  static formatFileSize(bytes)
  {
    if (bytes === null || bytes === undefined || bytes === "")
    {
      return "";
    }

    const size = Number(bytes);

    if (!Number.isFinite(size) || size < 0)
    {
      return "";
    }

    if (size < 1024)
    {
      return `${size} B`;
    }

    const units   = ["KB", "MB", "GB", "TB", "PB"];
    let value     = size;
    let unitIndex = -1;

    do
    {
      value /= 1024;
      unitIndex += 1;
    } while (value >= 1024 && unitIndex < units.length - 1);

    return `${Number(value.toFixed(1))} ${units[unitIndex]}`;
  }
}

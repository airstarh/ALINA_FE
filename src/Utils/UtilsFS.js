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
    msg:     UtilsFS.typeEmail,
    pdf:     UtilsFS.typePdf,
    zip:     UtilsFS.typeArchive,
    rar:     UtilsFS.typeArchive,
    arj:     UtilsFS.typeArchive,
    htm:     UtilsFS.typeWeb,
    html:    UtilsFS.typeWeb,
    mp3:     UtilsFS.typeAudio,
    wav:     UtilsFS.typeAudio,
    mp4:     UtilsFS.typeVideo,
    webm:    UtilsFS.typeVideo,
    avi:     UtilsFS.typeVideo,
    png:     UtilsFS.typeImage,
    jpg:     UtilsFS.typeImage,
    jpeg:    UtilsFS.typeImage,
    gif:     UtilsFS.typeImage,
    webp:    UtilsFS.typeImage,
    svg:     UtilsFS.typeImage,
  };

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

  static iconTranslationKey(fType)
  {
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

import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostBinding,
  Input,
  NgModule,
  Output,
  ViewChild,
  setClassMetadata,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  fromEvent,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-file-upload/fesm2022/mdb-angular-file-upload.mjs
var _c0 = ["input"];
var _c1 = ["previews"];
var _c2 = (a0, a1, a2) => ({
  disabled: a0,
  "has-preview": a1,
  "has-error": a2
});
var _c3 = (a0) => ({
  "has-multiple": a0
});
function MdbFileUploadComponent_p_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "p", 13);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r1.mainError);
  }
}
function MdbFileUploadComponent_ul_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "ul", 14)(1, "li", 15);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const error_r3 = ctx.$implicit;
    ɵɵadvance(2);
    ɵɵtextInterpolate(error_r3.message);
  }
}
function MdbFileUploadComponent_ng_container_12_div_1_img_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "img", 26);
  }
  if (rf & 2) {
    const preview_r4 = ɵɵnextContext().$implicit;
    ɵɵproperty("src", preview_r4.imageSrc, ɵɵsanitizeUrl);
  }
}
function MdbFileUploadComponent_ng_container_12_div_1_ng_container_3_i_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "i", 29);
  }
}
function MdbFileUploadComponent_ng_container_12_div_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, MdbFileUploadComponent_ng_container_12_div_1_ng_container_3_i_1_Template, 1, 0, "i", 27);
    ɵɵelementStart(2, "span", 28);
    ɵɵtext(3);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const preview_r4 = ɵɵnextContext().$implicit;
    ɵɵadvance();
    ɵɵproperty("ngIf", !preview_r4.isImage);
    ɵɵadvance(2);
    ɵɵtextInterpolate(preview_r4.extension);
  }
}
function MdbFileUploadComponent_ng_container_12_div_1_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 30);
    ɵɵlistener("click", function MdbFileUploadComponent_ng_container_12_div_1_button_5_Template_button_click_0_listener($event) {
      ɵɵrestoreView(_r5);
      const preview_r4 = ɵɵnextContext().$implicit;
      const ctx_r1 = ɵɵnextContext(2);
      ctx_r1._removeFile(preview_r4);
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵtext(1);
    ɵɵelement(2, "i", 31);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(3);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.removeBtn, " ");
  }
}
function MdbFileUploadComponent_ng_container_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 17)(1, "span", 18);
    ɵɵtemplate(2, MdbFileUploadComponent_ng_container_12_div_1_img_2_Template, 1, 1, "img", 19)(3, MdbFileUploadComponent_ng_container_12_div_1_ng_container_3_Template, 4, 2, "ng-container", 11);
    ɵɵelementEnd();
    ɵɵelementStart(4, "div", 20);
    ɵɵtemplate(5, MdbFileUploadComponent_ng_container_12_div_1_button_5_Template, 3, 1, "button", 21);
    ɵɵelementStart(6, "div", 22)(7, "div", 23)(8, "p", 24);
    ɵɵtext(9);
    ɵɵelementEnd();
    ɵɵelementStart(10, "p", 25);
    ɵɵtext(11);
    ɵɵelementEnd()()()()();
  }
  if (rf & 2) {
    const preview_r4 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", preview_r4.isImage);
    ɵɵadvance();
    ɵɵproperty("ngIf", !preview_r4.isImage);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !ctx_r1.removeBtnDisabled);
    ɵɵadvance(4);
    ɵɵtextInterpolate(preview_r4.name);
    ɵɵadvance(2);
    ɵɵtextInterpolate(ctx_r1.previewMsg);
  }
}
function MdbFileUploadComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, MdbFileUploadComponent_ng_container_12_div_1_Template, 12, 5, "div", 16);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r1._previews);
  }
}
function MdbFileUploadComponent_div_13_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 30);
    ɵɵlistener("click", function MdbFileUploadComponent_div_13_button_4_Template_button_click_0_listener($event) {
      ɵɵrestoreView(_r6);
      const ctx_r1 = ɵɵnextContext(2);
      ctx_r1._removeDefaultPreview();
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵtext(1);
    ɵɵelement(2, "i", 31);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.removeBtn, " ");
  }
}
function MdbFileUploadComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 17)(1, "span", 18);
    ɵɵelement(2, "img", 26);
    ɵɵelementEnd();
    ɵɵelementStart(3, "div", 20);
    ɵɵtemplate(4, MdbFileUploadComponent_div_13_button_4_Template, 3, 1, "button", 21);
    ɵɵelementStart(5, "div", 22)(6, "div", 23)(7, "p", 24);
    ɵɵtext(8);
    ɵɵelementEnd();
    ɵɵelementStart(9, "p", 25);
    ɵɵtext(10);
    ɵɵelementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("src", ctx_r1._defaultPreview.imageSrc, ɵɵsanitizeUrl);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !ctx_r1.removeBtnDisabled);
    ɵɵadvance(4);
    ɵɵtextInterpolate(ctx_r1._defaultPreview.name);
    ɵɵadvance(2);
    ɵɵtextInterpolate(ctx_r1.previewMsg);
  }
}
var mimeTypes = [{
  mime_type: "application/x-abiword",
  ext: ".abw"
}, {
  mime_type: "application/postscript",
  ext: ".ai"
}, {
  mime_type: "application/x-freearc",
  ext: ".arc"
}, {
  mime_type: "video/x-msvideo",
  ext: ".avi"
}, {
  mime_type: "application/vnd.amazon.ebook",
  ext: ".azw"
}, {
  mime_type: "application/octet-stream",
  ext: ".bin"
}, {
  mime_type: "application/x-bzip",
  ext: ".bz"
}, {
  mime_type: "application/x-bzip2",
  ext: ".bz2"
}, {
  mime_type: "application/x-cdf",
  ext: ".cda"
}, {
  mime_type: "application/x-csh",
  ext: ".csh"
}, {
  mime_type: "application/msword",
  ext: ".doc"
}, {
  mime_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ext: ".docx"
}, {
  mime_type: "application/vnd.ms-fontobject",
  ext: ".eot"
}, {
  mime_type: "application/epub+zip",
  ext: ".epub"
}, {
  mime_type: "application/gzip",
  ext: ".gz"
}, {
  mime_type: "text/html",
  ext: ".htm"
}, {
  mime_type: "image/vnd.microsoft.icon",
  ext: ".ico"
}, {
  mime_type: "text/calendar",
  ext: ".ics"
}, {
  mime_type: "application/java-archive",
  ext: ".jar"
}, {
  mime_type: "text/javascript",
  ext: ".js"
}, {
  mime_type: "application/json",
  ext: ".json"
}, {
  mime_type: "application/ld+json",
  ext: ".jsonld"
}, {
  mime_type: "audio/midi",
  ext: ".midi"
}, {
  mime_type: "text/javascript",
  ext: ".mjs"
}, {
  mime_type: "audio/mpeg",
  ext: ".mp3"
}, {
  mime_type: "video/mp4",
  ext: ".mp4"
}, {
  mime_type: "video/mpeg",
  ext: ".mpeg"
}, {
  mime_type: "application/vnd.apple.installer+xml",
  ext: ".mpkg"
}, {
  mime_type: "application/vnd.oasis.opendocument.presentation",
  ext: ".odp"
}, {
  mime_type: "application/vnd.oasis.opendocument.spreadsheet",
  ext: ".ods"
}, {
  mime_type: "application/vnd.oasis.opendocument.text",
  ext: ".odt"
}, {
  mime_type: "audio/ogg",
  ext: ".oga"
}, {
  mime_type: "video/ogg",
  ext: ".ogv"
}, {
  mime_type: "application/ogg",
  ext: ".ogx"
}, {
  mime_type: "audio/opus",
  ext: ".opus"
}, {
  mime_type: "font/otf",
  ext: ".otf"
}, {
  mime_type: "application/x-httpd-php",
  ext: ".php"
}, {
  mime_type: "application/vnd.ms-powerpoint",
  ext: ".ppt"
}, {
  mime_type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ext: ".pptx"
}, {
  mime_type: "application/vnd.rar",
  ext: ".rar"
}, {
  mime_type: "application/x-sh",
  ext: ".sh"
}, {
  mime_type: "image/svg+xml",
  ext: ".svg"
}, {
  mime_type: "application/x-shockwave-flash",
  ext: ".swf"
}, {
  mime_type: "application/x-tar",
  ext: ".tar"
}, {
  mime_type: "text/plain",
  ext: ".txt"
}, {
  mime_type: "application/vnd.visio",
  ext: ".vsd"
}, {
  mime_type: "audio/webm",
  ext: ".weba"
}, {
  mime_type: "application/xhtml+xml",
  ext: ".xhtml"
}, {
  mime_type: "application/vnd.ms-excel",
  ext: ".xls"
}, {
  mime_type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ext: ".xlsx"
}, {
  mime_type: "application/vnd.mozilla.xul+xml",
  ext: ".xul"
}, {
  mime_type: "video/3gpp",
  ext: ".x3gp"
}, {
  mime_type: "application/x-7z-compressed",
  ext: ".7z"
}];
var UnitSize;
(function(UnitSize2) {
  UnitSize2[UnitSize2["G"] = 1e9] = "G";
  UnitSize2[UnitSize2["M"] = 1e6] = "M";
  UnitSize2[UnitSize2["K"] = 1e3] = "K";
  UnitSize2[UnitSize2["B"] = 1] = "B";
})(UnitSize || (UnitSize = {}));
var MdbFileUploadComponent = class _MdbFileUploadComponent {
  _cdRef;
  input;
  previews;
  wrapper = true;
  maxFileSize = Infinity;
  defaultPreview = null;
  height = null;
  disabled = false;
  acceptedExtensions = null;
  multiple = false;
  defaultMsg = "Drag and drop a file here or click";
  mainError = "Ooops, something wrong happened.";
  maxSizeError = "Your file is too big (Max size ~~~)";
  formatError = "Your file has incorrect file format (correct format(s) ~~~)";
  quantityError = "Too many files (allowed quantity of files ~~~)";
  previewMsg = "Drag and drop or click to replace";
  removeBtn = "Remove";
  removeBtnDisabled = false;
  maxFileQuantity = Infinity;
  mimeTypes = [];
  uploadError = new EventEmitter();
  fileAdded = new EventEmitter();
  fileRemoved = new EventEmitter();
  _errors = [];
  _files = [];
  _previews = [];
  _defaultPreview = null;
  reset() {
    this.input.nativeElement.value = "";
    this._files = [];
    this._previews = [];
    this._errors = [];
    this._defaultPreview = null;
    this._cdRef.markForCheck();
  }
  _showMainError = false;
  _imageFileExtensions = ["png", "jpg", "jpeg", "bmp", "gif", "webp", "svg"];
  _destroy$ = new Subject();
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  ngOnInit() {
    if (this.defaultPreview) {
      this._setupDefaultPreview();
    }
    if (this.multiple) {
      this._setupDragEvents();
    }
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  _setupDefaultPreview() {
    const previewParameters = this.defaultPreview.split("/");
    const name = previewParameters[previewParameters.length - 1];
    const extension = name.split(".")[1];
    const isImage = this._imageFileExtensions.includes(extension);
    const imageSrc = isImage && this.defaultPreview;
    this._defaultPreview = {
      name,
      isImage,
      extension,
      imageSrc
    };
  }
  _setupDragEvents() {
    fromEvent(this.previews.nativeElement, "drop").pipe(takeUntil(this._destroy$)).subscribe((event) => {
      event.preventDefault();
      const files = event.dataTransfer ? event.dataTransfer.files : [];
      if (files.length) {
        this._handleFileUpload(files);
      }
    });
    fromEvent(this.previews.nativeElement, "dragover").pipe(takeUntil(this._destroy$)).subscribe((event) => {
      event.preventDefault();
    });
  }
  _handleChangeEvent(event) {
    const files = event.target.files;
    if (!files.length) {
      return;
    }
    this._handleFileUpload(files);
  }
  _handleFileUpload(files) {
    this._errors = [];
    this._validateFiles(files);
    if (this._errors.length) {
      this.uploadError.emit(this._errors);
      return;
    }
    const canUploadMoreFiles = this.maxFileQuantity >= this._files.length + files.length;
    if (this.multiple && !canUploadMoreFiles) {
      return;
    }
    if (this.multiple) {
      this._handleMultipleFileUpload(files);
    } else {
      this._previews = [];
      this._handleSingleFileUpload(files[0]);
    }
  }
  _validateFiles(files) {
    Array.from(files).forEach((file) => {
      this._checkFileSize(file);
      this._checkAcceptedExtensions(file);
    });
  }
  _checkFileSize(file) {
    const fileSizeMb = file.size / UnitSize.M;
    if (fileSizeMb > this.maxFileSize) {
      const type = "maxSizeError";
      const message = this.maxSizeError.replace("~~~", `${this.maxFileSize}M`);
      this._errors.push({
        type,
        message
      });
    }
  }
  _checkAcceptedExtensions(file) {
    if (!this.acceptedExtensions) {
      return;
    }
    const extensionsForMapping = [".abw", ".ai", ".arc", ".avi", ".azw", ".bin", ".bz", ".bz2", ".cda", ".csh", ".doc", ".docx", ".eot", ".epub", ".gz", ".htm", ".ico", ".ics", ".jar", ".js", ".json", ".jsonld", ".midi", ".mjs", ".mp3", ".mp4", ".mpeg", ".mpkg", ".odp", ".ods", ".odt", ".oga", ".ogv", ".ogx", ".opus", ".otf", ".php", ".ppt", ".pptx", ".rar", ".sh", ".svg", ".swf", ".tar", ".txt", ".vsd", ".weba", ".xhtml", ".xls", ".xlsx", ".xul", ".x3gp", ".7z"];
    const acceptedExtensions = this.acceptedExtensions.split(",");
    if (this.mimeTypes.length) {
      this.mimeTypes.forEach((mimeType) => {
        const index = mimeTypes.findIndex((item) => item.ext === mimeType.ext);
        if (index !== -1) {
          mimeTypes[index] = mimeType;
        } else {
          mimeTypes.push(mimeType);
          extensionsForMapping.push(mimeType.ext);
        }
      });
    }
    if (acceptedExtensions.length) {
      const fileMainType = file.type.split("/")[0];
      let fileSecondType = file.type.split("/")[1];
      let isAcceptedFormat = false;
      acceptedExtensions.forEach((format) => {
        format = format.trim();
        const extension = format;
        const isMappingNeeded = extensionsForMapping.indexOf(format) > -1;
        if (isMappingNeeded) {
          format = mimeTypes.find((mimeType) => mimeType["ext"] === format)["mime_type"];
        }
        if (format.includes("/*") && format.includes(fileMainType)) {
          isAcceptedFormat = true;
        } else if (format.includes("/") && format.includes(fileMainType) && format.includes(fileSecondType)) {
          isAcceptedFormat = true;
        } else if (format.includes(fileSecondType)) {
          isAcceptedFormat = true;
        } else if (!file.type && acceptedExtensions.includes(extension)) {
          isAcceptedFormat = true;
        }
      });
      if (!isAcceptedFormat) {
        const type = "formatError";
        const message = this.formatError.replace("~~~", this.acceptedExtensions.split(",").join(" "));
        this._errors.push({
          type,
          message
        });
      }
    }
  }
  _handleSingleFileUpload(file) {
    this._createPreview(file);
    this._files.push(file);
    this.fileAdded.emit([file]);
  }
  _handleMultipleFileUpload(files) {
    Array.from(files).forEach((file) => this._createPreview(file));
    this._files = [...this._files, ...files];
    this.fileAdded.emit([...files]);
    this.input.nativeElement.value = "";
  }
  _createPreview(file) {
    const name = file.name;
    const types = file.type.split("/");
    const isImage = types[0] === "image";
    const extension = types[1];
    let imageSrc;
    if (isImage) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        imageSrc = reader.result;
        this._previews.push({
          file,
          name,
          isImage,
          imageSrc,
          extension
        });
        this._cdRef.markForCheck();
      };
    } else {
      this._previews.push({
        file,
        name,
        isImage,
        extension
      });
    }
    this._cdRef.markForCheck();
  }
  _removeFile(preview) {
    const previewIndex = this._previews.indexOf(preview);
    const fileIndex = this._files.indexOf(preview.file);
    this._previews.splice(previewIndex, 1);
    this._files.splice(fileIndex, 1);
    this.input.nativeElement.value = "";
    this.fileRemoved.emit(preview.file);
  }
  _removeDefaultPreview() {
    this._defaultPreview = null;
  }
  _handlePreviewsClick() {
    if (this.multiple && this._previews.length) {
      this.input.nativeElement.click();
    }
  }
  static ɵfac = function MdbFileUploadComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbFileUploadComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbFileUploadComponent,
    selectors: [["mdb-file-upload"]],
    viewQuery: function MdbFileUploadComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 7);
        ɵɵviewQuery(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.input = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.previews = _t.first);
      }
    },
    hostVars: 2,
    hostBindings: function MdbFileUploadComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("file-upload-wrapper", ctx.wrapper);
      }
    },
    inputs: {
      maxFileSize: "maxFileSize",
      defaultPreview: "defaultPreview",
      height: "height",
      disabled: "disabled",
      acceptedExtensions: "acceptedExtensions",
      multiple: "multiple",
      defaultMsg: "defaultMsg",
      mainError: "mainError",
      maxSizeError: "maxSizeError",
      formatError: "formatError",
      quantityError: "quantityError",
      previewMsg: "previewMsg",
      removeBtn: "removeBtn",
      removeBtnDisabled: "removeBtnDisabled",
      maxFileQuantity: "maxFileQuantity",
      mimeTypes: "mimeTypes"
    },
    outputs: {
      uploadError: "uploadError",
      fileAdded: "fileAdded",
      fileRemoved: "fileRemoved"
    },
    decls: 14,
    vars: 18,
    consts: [["input", ""], ["previews", ""], [1, "file-upload", 3, "ngClass"], [1, "file-upload-message"], [1, "fas", "fa-cloud-upload-alt", "file-upload-cloud-icon"], [1, "file-upload-default-message"], ["class", "file-upload-main-error", 4, "ngIf"], [1, "file-upload-mask"], ["class", "file-upload-errors", 4, "ngFor", "ngForOf"], ["type", "file", 1, "file-upload-input", 3, "change", "ngClass"], [1, "file-upload-previews", 3, "click"], [4, "ngIf"], ["class", "file-upload-preview", 4, "ngIf"], [1, "file-upload-main-error"], [1, "file-upload-errors"], [1, "file-upload-error"], ["class", "file-upload-preview", 4, "ngFor", "ngForOf"], [1, "file-upload-preview"], [1, "file-upload-render"], ["class", "file-upload-preview-img", 3, "src", 4, "ngIf"], [1, "file-upload-preview-details"], ["type", "button", "class", "btn btn-danger file-upload-remove-file-btn", 3, "click", 4, "ngIf"], [1, "file-upload-details-container"], [1, "file-upload-preview-details-inner"], [1, "file-upload-file-name"], [1, "file-upload-preview-message"], [1, "file-upload-preview-img", 3, "src"], ["class", "fas fa-file file-upload-file-icon", 4, "ngIf"], [1, "file-upload-extension"], [1, "fas", "fa-file", "file-upload-file-icon"], ["type", "button", 1, "btn", "btn-danger", "file-upload-remove-file-btn", 3, "click"], [1, "fa", "fa-trash-alt", "ms-1"]],
    template: function MdbFileUploadComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵelementStart(0, "div", 2)(1, "div", 3);
        ɵɵelement(2, "i", 4);
        ɵɵelementStart(3, "p", 5);
        ɵɵtext(4);
        ɵɵelementEnd();
        ɵɵtemplate(5, MdbFileUploadComponent_p_5_Template, 2, 1, "p", 6);
        ɵɵelementEnd();
        ɵɵelement(6, "div", 7);
        ɵɵtemplate(7, MdbFileUploadComponent_ul_7_Template, 3, 1, "ul", 8);
        ɵɵelementStart(8, "input", 9, 0);
        ɵɵlistener("change", function MdbFileUploadComponent_Template_input_change_8_listener($event) {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx._handleChangeEvent($event));
        });
        ɵɵelementEnd();
        ɵɵelementStart(10, "div", 10, 1);
        ɵɵlistener("click", function MdbFileUploadComponent_Template_div_click_10_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx._handlePreviewsClick());
        });
        ɵɵtemplate(12, MdbFileUploadComponent_ng_container_12_Template, 2, 1, "ng-container", 11)(13, MdbFileUploadComponent_div_13_Template, 11, 4, "div", 12);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵstyleProp("height", ctx.height ? ctx.height : null, "px");
        ɵɵproperty("ngClass", ɵɵpureFunction3(12, _c2, ctx.disabled, ctx._previews.length || ctx._defaultPreview, ctx._errors.length));
        ɵɵadvance(4);
        ɵɵtextInterpolate(ctx.defaultMsg);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx._errors.length);
        ɵɵadvance(2);
        ɵɵproperty("ngForOf", ctx._errors);
        ɵɵadvance();
        ɵɵproperty("ngClass", ɵɵpureFunction1(16, _c3, ctx.multiple));
        ɵɵattribute("disabled", ctx.disabled ? "" : null)("multiple", ctx.multiple ? ctx.multiple : null)("accept", ctx.acceptedExtensions ? ctx.acceptedExtensions : null);
        ɵɵadvance(4);
        ɵɵproperty("ngIf", !ctx._errors.length);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx._defaultPreview && !ctx._files.length);
      }
    },
    dependencies: [NgClass, NgForOf, NgIf],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbFileUploadComponent, [{
    type: Component,
    args: [{
      selector: "mdb-file-upload",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: `<div
  class="file-upload"
  [ngClass]="{
    disabled: disabled,
    'has-preview': _previews.length || _defaultPreview,
    'has-error': _errors.length
  }"
  [style.height.px]="height ? height : null"
>
  <div class="file-upload-message">
    <i class="fas fa-cloud-upload-alt file-upload-cloud-icon"></i>
    <p class="file-upload-default-message">{{ defaultMsg }}</p>
    <p class="file-upload-main-error" *ngIf="_errors.length">{{ mainError }}</p>
  </div>
  <div class="file-upload-mask"></div>
  <ul class="file-upload-errors" *ngFor="let error of _errors">
    <li class="file-upload-error">{{ error.message }}</li>
  </ul>
  <input
    #input
    type="file"
    class="file-upload-input"
    [ngClass]="{ 'has-multiple': multiple }"
    [attr.disabled]="disabled ? '' : null"
    [attr.multiple]="multiple ? multiple : null"
    [attr.accept]="acceptedExtensions ? acceptedExtensions : null"
    (change)="_handleChangeEvent($event)"
  />
  <div #previews class="file-upload-previews" (click)="_handlePreviewsClick()">
    <ng-container *ngIf="!_errors.length">
      <div class="file-upload-preview" *ngFor="let preview of _previews">
        <span class="file-upload-render">
          <img *ngIf="preview.isImage" class="file-upload-preview-img" [src]="preview.imageSrc" />
          <ng-container *ngIf="!preview.isImage">
            <i *ngIf="!preview.isImage" class="fas fa-file file-upload-file-icon"></i>
            <span class="file-upload-extension">{{ preview.extension }}</span>
          </ng-container>
        </span>
        <div class="file-upload-preview-details">
          <button
            *ngIf="!removeBtnDisabled"
            type="button"
            class="btn btn-danger file-upload-remove-file-btn"
            (click)="_removeFile(preview); $event.stopPropagation()"
          >
            {{ removeBtn }}
            <i class="fa fa-trash-alt ms-1"></i>
          </button>
          <div class="file-upload-details-container">
            <div class="file-upload-preview-details-inner">
              <p class="file-upload-file-name">{{ preview.name }}</p>
              <p class="file-upload-preview-message">{{ previewMsg }}</p>
            </div>
          </div>
        </div>
      </div>
    </ng-container>

    <div *ngIf="_defaultPreview && !_files.length" class="file-upload-preview">
      <span class="file-upload-render">
        <img class="file-upload-preview-img" [src]="_defaultPreview.imageSrc" />
      </span>
      <div class="file-upload-preview-details">
        <button
          *ngIf="!removeBtnDisabled"
          type="button"
          class="btn btn-danger file-upload-remove-file-btn"
          (click)="_removeDefaultPreview(); $event.stopPropagation()"
        >
          {{ removeBtn }}
          <i class="fa fa-trash-alt ms-1"></i>
        </button>
        <div class="file-upload-details-container">
          <div class="file-upload-preview-details-inner">
            <p class="file-upload-file-name">{{ _defaultPreview.name }}</p>
            <p class="file-upload-preview-message">{{ previewMsg }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], {
    input: [{
      type: ViewChild,
      args: ["input", {
        static: true
      }]
    }],
    previews: [{
      type: ViewChild,
      args: ["previews", {
        static: true
      }]
    }],
    wrapper: [{
      type: HostBinding,
      args: ["class.file-upload-wrapper"]
    }],
    maxFileSize: [{
      type: Input
    }],
    defaultPreview: [{
      type: Input
    }],
    height: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    acceptedExtensions: [{
      type: Input
    }],
    multiple: [{
      type: Input
    }],
    defaultMsg: [{
      type: Input
    }],
    mainError: [{
      type: Input
    }],
    maxSizeError: [{
      type: Input
    }],
    formatError: [{
      type: Input
    }],
    quantityError: [{
      type: Input
    }],
    previewMsg: [{
      type: Input
    }],
    removeBtn: [{
      type: Input
    }],
    removeBtnDisabled: [{
      type: Input
    }],
    maxFileQuantity: [{
      type: Input
    }],
    mimeTypes: [{
      type: Input
    }],
    uploadError: [{
      type: Output
    }],
    fileAdded: [{
      type: Output
    }],
    fileRemoved: [{
      type: Output
    }]
  });
})();
var MdbFileUploadModule = class _MdbFileUploadModule {
  static ɵfac = function MdbFileUploadModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbFileUploadModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbFileUploadModule,
    declarations: [MdbFileUploadComponent],
    imports: [CommonModule],
    exports: [MdbFileUploadComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbFileUploadModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbFileUploadComponent],
      imports: [CommonModule],
      exports: [MdbFileUploadComponent]
    }]
  }], null, null);
})();
export {
  MdbFileUploadComponent,
  MdbFileUploadModule
};
//# sourceMappingURL=mdb-angular-file-upload.js.map

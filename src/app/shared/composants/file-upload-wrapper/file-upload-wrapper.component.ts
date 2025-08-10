import {
  Component,
  EventEmitter,
  forwardRef,
  OnInit,
  Output,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export const CUSTOM_INPUT_CONTROL_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => FileUploadWrapperComponent),
  multi: true,
};

@Component({
  selector: 'app-file-upload-wrapper',
  templateUrl: './file-upload-wrapper.component.html',
  styleUrls: ['./file-upload-wrapper.component.scss'],
  standalone: false,
  providers: [CUSTOM_INPUT_CONTROL_VALUE_ACCESSOR],
})
export class FileUploadWrapperComponent
  implements ControlValueAccessor, OnInit
{
  ngOnInit(): void {}

  constructor() {}

  @Output() fileSelected = new EventEmitter<File | null>();

  private onChange: (file: File | null) => void = () => {};
  private onTouched: () => void = () => {};
  private file: File | null = null;

  writeValue(file: File | null): void {
    this.file = file;
    // Optionnel : tu peux stocker le fichier si besoin
  }

  registerOnChange(fn: (file: File | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    // Si tu veux gérer le disabled, sinon tu peux ignorer
  }

  onFileAdded(files: any): void {
    const fileArray = files as File[];
    if (fileArray && fileArray.length > 0) {
      this.file = fileArray[0];
      this.onChange(this.file);
      this.fileSelected.emit(this.file);
    }
  }

  onFileRemoved(): void {
    this.file = null;
    this.onChange(this.file);
    this.fileSelected.emit(null);
  }
}

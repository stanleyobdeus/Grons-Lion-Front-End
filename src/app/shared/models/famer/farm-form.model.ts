// farm-form.model.ts
import { FormControl, FormGroup, Validators } from '@angular/forms';

export class FarmFormBuilder {
  static buildFirstFormGroup(): FormGroup {
    return new FormGroup({
      nameFarmer: new FormControl('', [Validators.required, Validators.maxLength(100)]),
      typeFarmer: new FormControl(''),
      surfaceFamer: new FormControl(''),
      numberEnregistrement: new FormControl(''),
      hasElectricity: new FormControl(''),
      isFenced: new FormControl(''),
      businessLicenseDate: new FormControl(''),
      taxIdentificationNumber: new FormControl(''),
      creationDate: new FormControl(''),
      legalStatus: new FormControl(''),
      description: new FormControl(''),
      picture: new FormControl(null, Validators.required),
    });
  }

  static buildSecondFormGroup(): FormGroup {
    return new FormGroup({
      street: new FormControl('', Validators.required),
      addressLine1: new FormControl('', Validators.required),
      addressLine2: new FormControl(''),
      city: new FormControl('', Validators.required),
      province: new FormControl('', Validators.required),
      postalCode: new FormControl('', Validators.required),
      country: new FormControl(''),
      famerTelephone: new FormControl('', [Validators.pattern(/^\+?[0-9]{10,15}$/)]),
      famerEmail: new FormControl('', [Validators.email]),
      latitude: new FormControl(''),
      longitude: new FormControl(''),
    });
  }

  static buildOwnerFormGroup(): FormGroup {
    return new FormGroup({
      ownerFirstname: new FormControl(''),
      ownerLastName: new FormControl(''),
      ownerSexe: new FormControl(''),
      numeroIdentiteOwner: new FormControl(''),
      ownerTelephone: new FormControl(''),
      ownerEmail: new FormControl(''),
      ownerAddress: new FormControl(''),
      ownerCountry: new FormControl(''),
      ownerCity: new FormControl(''),
      ownerCodePostal: new FormControl(''),
      ownerImage: new FormControl(''),
    });
  }
}

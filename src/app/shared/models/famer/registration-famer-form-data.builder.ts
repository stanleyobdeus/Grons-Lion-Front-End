import { FormGroup } from '@angular/forms';
import { AdressDto } from './registration-famer.model';

export class RegistrationFamerFormDataBuilder {
  static build(
    firstFormGroup: FormGroup,
    secondFormGroup: FormGroup,
    fileFamer: File
  ): FormData {
    const f1 = firstFormGroup.value;
    const f2 = secondFormGroup.value;

    const addressFamer: AdressDto = {
      street: f2.street || f2.addressLine1,
      city: f2.city,
      state: f2.province,
      country: f2.country,
      postal_code: f2.postalCode,
      latitude: f2.latitude,
      longitude: f2.longitude,
    };

    const dto = {
      famerName: f1.nameFarmer,
      famerTelephone: f2.famerTelephone || null,
      famerEmail: f2.famerEmail || null,
      nombreWorker: null,
      nombreCage: null,
      description: f1.description || null,
      typeFarmer: f1.typeFarmer || null,
      addressFamer,
      isFenced: f1.isFenced === true || f1.isFenced === 'true',
      surfaceFamer: f1.surfaceFamer ? parseFloat(f1.surfaceFamer) : null,
      numberEnregistrement: f1.numberEnregistrement || null,
      hasElectricity: f1.hasElectricity === true || f1.hasElectricity === 'true',
      legalStatus: f1.legalStatus || null,
      businessLicenseDate: f1.businessLicenseDate || null,
      taxIdentificationNumber: f1.taxIdentificationNumber || null,
      creationDate: f1.creationDate || null,
      status: 'EN_ATTENTE',
    };

    const formData = new FormData();
    formData.append(
      'registrationFamer',
      new Blob([JSON.stringify(dto)], { type: 'application/json' })
    );
    formData.append('fileFamer', fileFamer);

    return formData;
  }
}

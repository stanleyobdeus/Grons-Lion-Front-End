import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MdbEcommerceGalleryComponent } from './ecommerce-gallery.component';
import { MdbMultiItemCarouselModule } from 'mdb-angular-multi-item-carousel';
import { MdbLightboxModule } from 'mdb-angular-ui-kit/lightbox';
import { MdbEcommerceGalleryImageDirective } from './ecommerce-gallery-image.directive';
import { MdbEcommerceGalleryMainImgComponent } from './ecommerce-gallery-main-img.component';

@NgModule({
  declarations: [
    MdbEcommerceGalleryComponent,
    MdbEcommerceGalleryImageDirective,
    MdbEcommerceGalleryMainImgComponent,
  ],
  imports: [CommonModule, MdbLightboxModule, MdbMultiItemCarouselModule],
  exports: [
    MdbEcommerceGalleryComponent,
    MdbEcommerceGalleryImageDirective,
    MdbEcommerceGalleryMainImgComponent,
  ],
})
export class MdbEcommerceGalleryModule {}

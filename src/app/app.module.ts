import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClient, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { MdbCalendarModule } from 'mdb-angular-calendar';
import { MdbCaptchaModule } from 'mdb-angular-captcha';
import { MdbColorPickerModule } from 'mdb-angular-color-picker';
import { MdbCookiesManagementService } from 'mdb-angular-cookies-management';
import { MdbCountdownModule } from 'mdb-angular-countdown';
import { MdbDataParserModule } from 'mdb-angular-data-parser';
import { MdbDragAndDropModule } from 'mdb-angular-drag-and-drop';
import { MdbEcommerceGalleryModule } from 'mdb-angular-ecommerce-gallery';
import { MdbInputMaskModule } from 'mdb-angular-input-mask';
import { MdbMentionModule } from 'mdb-angular-mention';
import { MdbMultiItemCarouselModule } from 'mdb-angular-multi-item-carousel';
import { MdbOnboardingModule } from 'mdb-angular-onboarding';
import { MdbOrganizationChartModule } from 'mdb-angular-organization-chart';
import { MdbParallaxModule } from 'mdb-angular-parallax';
import { MdbScrollStatusService } from 'mdb-angular-scroll-status';
import { MdbStorageManagementService } from 'mdb-angular-storage-management';
import { MdbTransferModule } from 'mdb-angular-transfer';
import { MdbTreeTableModule } from 'mdb-angular-treetable';
import { MdbTreeviewModule } from 'mdb-angular-treeview';
import { MdbAccordionModule } from 'mdb-angular-ui-kit/accordion';
import { MdbAutocompleteModule } from 'mdb-angular-ui-kit/autocomplete';
import { MdbCarouselModule } from 'mdb-angular-ui-kit/carousel';
import { MdbChartModule } from 'mdb-angular-ui-kit/charts';
import { MdbCheckboxModule } from 'mdb-angular-ui-kit/checkbox';
import { MdbChipsModule } from 'mdb-angular-ui-kit/chips';
import { MdbCollapseModule } from 'mdb-angular-ui-kit/collapse';
import { MdbDatepickerModule } from 'mdb-angular-ui-kit/datepicker';
import { MdbDropdownModule } from 'mdb-angular-ui-kit/dropdown';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbInfiniteScrollModule } from 'mdb-angular-ui-kit/infinite-scroll';
import { MdbLazyLoadingModule } from 'mdb-angular-ui-kit/lazy-loading';
import { MdbLightboxModule } from 'mdb-angular-ui-kit/lightbox';
import { MdbLoadingModule } from 'mdb-angular-ui-kit/loading';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { MdbMultiRangeModule } from 'mdb-angular-ui-kit/multi-range';
import { MdbNotificationModule } from 'mdb-angular-ui-kit/notification';
import { MdbPopconfirmModule } from 'mdb-angular-ui-kit/popconfirm';
import { MdbPopoverModule } from 'mdb-angular-ui-kit/popover';
import { MdbRadioModule } from 'mdb-angular-ui-kit/radio';
import { MdbRangeModule } from 'mdb-angular-ui-kit/range';
import { MdbRatingModule } from 'mdb-angular-ui-kit/rating';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { MdbScrollbarModule } from 'mdb-angular-ui-kit/scrollbar';
import { MdbScrollspyModule } from 'mdb-angular-ui-kit/scrollspy';
import { MdbSelectModule } from 'mdb-angular-ui-kit/select';
import { MdbSidenavModule } from 'mdb-angular-ui-kit/sidenav';
import { MdbSmoothScrollModule } from 'mdb-angular-ui-kit/smooth-scroll';
import { MdbStepperModule } from 'mdb-angular-ui-kit/stepper';
import { MdbStickyModule } from 'mdb-angular-ui-kit/sticky';
import { MdbTableModule } from 'mdb-angular-ui-kit/table';
import { MdbTabsModule } from 'mdb-angular-ui-kit/tabs';
import { MdbTimepickerModule } from 'mdb-angular-ui-kit/timepicker';
import { MdbTooltipModule } from 'mdb-angular-ui-kit/tooltip';
import { MdbValidationModule } from 'mdb-angular-ui-kit/validation';
import { MdbVectorMapModule } from 'mdb-angular-vector-maps';
import { MdbWysiwygModule } from 'mdb-angular-wysiwyg';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthentificationModule } from './authentification/authentification.module';
import { AccountManagerModule } from './features/account-manager/account-manager.module';
import { CreateAccountModule } from './features/create-account/create-account.module';
import { FeaturesModule } from './features/features.module';
import { LayoutModule } from './layout/layout.module';
import { SharedModule } from './shared/shared.module';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MdbAccordionModule,
    MdbAutocompleteModule,
    MdbCarouselModule,
    MdbChartModule,
    MdbCheckboxModule,
    MdbChipsModule,
    MdbCollapseModule,
    MdbDatepickerModule,
    MdbDropdownModule,
    MdbFormsModule,
    MdbInfiniteScrollModule,
    MdbLazyLoadingModule,
    MdbLightboxModule,
    MdbLoadingModule,
    MdbModalModule,
    MdbNotificationModule,
    MdbPopconfirmModule,
    MdbPopoverModule,
    MdbRadioModule,
    MdbRangeModule,
    MdbRatingModule,
    MdbRippleModule,
    MdbScrollbarModule,
    MdbScrollspyModule,
    MdbSelectModule,
    MdbSidenavModule,
    MdbSmoothScrollModule,
    MdbStepperModule,
    MdbStickyModule,
    MdbTableModule,
    MdbTabsModule,
    MdbTimepickerModule,
    MdbTooltipModule,
    MdbValidationModule,
    MdbMultiRangeModule,
    MdbCalendarModule,
    MdbWysiwygModule,
    MdbDragAndDropModule,
    MdbVectorMapModule,
    MdbTreeviewModule,
    MdbTransferModule,
    MdbMentionModule,
    MdbOnboardingModule,
    MdbParallaxModule,
    MdbInputMaskModule,
    MdbCountdownModule,
    MdbMultiItemCarouselModule,
    MdbEcommerceGalleryModule,
    MdbColorPickerModule,
    MdbCaptchaModule,
    MdbOrganizationChartModule,
    MdbDataParserModule,
    MdbTreeTableModule,
    FeaturesModule,
    LayoutModule,
    AuthentificationModule,
    AppRoutingModule,
    SharedModule,
    AccountManagerModule,
    CreateAccountModule,

    TranslateModule.forRoot({
      defaultLanguage: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [
    MdbCookiesManagementService,
    MdbStorageManagementService,
    MdbScrollStatusService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

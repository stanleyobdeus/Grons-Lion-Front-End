import { OverlayModule } from '@angular/cdk/overlay';
import { NgModule } from '@angular/core';
import { MdbOnboardingComponent } from './onboarding.component';
import { MdbOnboardingService } from './onboarding.service';
import { MdbOnboardingDirective } from './onboarding.directive';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [MdbOnboardingComponent, MdbOnboardingDirective],
  imports: [CommonModule, OverlayModule],
  exports: [MdbOnboardingComponent, MdbOnboardingDirective],
  providers: [MdbOnboardingService],
})
export class MdbOnboardingModule {}

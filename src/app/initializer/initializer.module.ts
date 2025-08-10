import { CommonModule } from '@angular/common';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { ConfigService } from './config.service';

@NgModule({
  imports: [CommonModule],
  providers: [
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: (config: ConfigService) => {
        return () => config.loadConfig();
      },
      deps: [ConfigService],
    },
  ],
})
export class InitializerModule {}

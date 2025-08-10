import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, take, tap } from 'rxjs';
import { Config } from './config.model';

const CONFIG_PATH = './assets/conf/config.json';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private http = inject(HttpClient);

  private config$$ = new BehaviorSubject<null | Config>(null);
  readonly config$ = this.config$$.asObservable();
  private http$$ = this.http.get<Config>(CONFIG_PATH).pipe(
    take(1),
    tap((config) => this.config$$.next(config))
  );

  loadConfig() {
    return this.http$$;
  }
}

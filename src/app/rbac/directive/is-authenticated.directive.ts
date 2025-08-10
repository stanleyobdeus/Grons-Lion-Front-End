import {Directive, inject, OnInit, TemplateRef, ViewContainerRef} from '@angular/core';
import {AuthentificationService} from "../../authentification/authentification.service";

@Directive({
  selector: '[isAuthenticated]'
})
export class IsAuthenticated implements OnInit {

  authentificationService = inject(AuthentificationService);

  private templateRef = inject(TemplateRef);
  private viewContainer = inject(ViewContainerRef);

  ngOnInit(): void {
    if (this.authentificationService.isAuthentificated() === true) {
      this.viewContainer.clear();
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}

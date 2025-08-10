import {DestroyRef, Directive, inject, OnInit, TemplateRef, ViewContainerRef} from "@angular/core";
import {Roles} from "../model/role";
import {UserRoleService} from "../service/user-role.service";
import {tap} from "rxjs";
import {RbacUtils} from "../rbac-utils";
import {takeUntilDestroyed} from "@angular/core/rxjs-interop";

@Directive()
export abstract class UserRolesBaseDirective implements OnInit {

  private userRoleService = inject(UserRoleService);

  private templateRef = inject(TemplateRef);
  private viewContainer = inject(ViewContainerRef);
  private destroyRef = inject(DestroyRef);

  protected abstract getRoles(): Roles[];

  ngOnInit(): void {
    this.userRoleService.userRole$.pipe(takeUntilDestroyed(this.destroyRef), tap(userRole => {
      if (RbacUtils.isGranted(this.getRoles(), userRole)) {
        this.viewContainer.clear();
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    })).subscribe()
  }
}

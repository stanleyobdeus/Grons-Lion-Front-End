import { Injectable } from '@angular/core';
import { shareReplay, Subject } from 'rxjs';
import { UserRole } from '../model/user.role';

@Injectable()
export class UserRoleService {
  private userRole$$ = new Subject<UserRole>();
  userRole$ = this.userRole$$.asObservable().pipe(shareReplay());
  private userRole!: UserRole;

  public initUserRole$(userRole: UserRole) {
    this.userRole = userRole;
    this.userRole$$.next(userRole);
  }

  public _userRole(): UserRole {
    return Object.assign({}, this.userRole);
  }
}

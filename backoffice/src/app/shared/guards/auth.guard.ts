import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Router } from "@angular/router";

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {

    if (isPlatformBrowser(this.platformId)) {
      try {
        const currentUserString = localStorage.getItem('user_token');
        const currentUser = JSON.parse(currentUserString as string)
        if (currentUser) {
          return true;
        }
      } catch (error) {
        console.log(error)
      }

      // not logged in so redirect to login page with the return url
      this.router.navigate(['/session/login']);
      return false;
    }

    return true;

  }
}

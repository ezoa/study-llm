
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Router, NavigationEnd, RouterLink, Event } from "@angular/router";
import { filter } from "rxjs";

@Component({
     selector: 'app-asidebar',
     standalone: true,
     imports: [RouterLink],
     changeDetection: ChangeDetectionStrategy.OnPush,
     template: `
    <div class="pl-10 w-full bg-[#2A3335] h-[50px] flex flex-row items-center gap-7 mb-[50px]">

              @if (containsRoute("client")) {
               <p routerLink="/dashboard/client/liste" [class]="isSelectedRoute('/dashboard/client/liste')">
                    <span>Clients</span> 
                </p>
                <p routerLink="/dashboard/client/agence" [class]="isSelectedRoute('/dashboard/client/agence')" >
                    <span>Agences</span> 
                </p>

              }
               

              @if (containsRoute("propriete")) {
                <p routerLink="/dashboard/propriete/liste" [class]="isSelectedRoute('/dashboard/propriete/liste')">
                    <span>Propriétés</span> 
                </p>
                <p routerLink="/dashboard/propriete/type" [class]="isSelectedRoute('/dashboard/propriete/type')">
                    <span>Type de Propriétés</span> 
                </p>
                <p routerLink="/dashboard/propriete/commodites" [class]="isSelectedRoute('/dashboard/propriete/commodites')" >
                    <span>Commodités</span> 
                </p>
                <p routerLink="/dashboard/propriete/caracteristiques" [class]="isSelectedRoute('/dashboard/propriete/caracteristiques')" >
                    <span>Caractéristiques</span> 
                </p>
              }


              @if (containsRoute("parametres")) {
                
               <p routerLink="/dashboard/parametres/administrateur" [class]="isSelectedRoute('/dashboard/parametres/administrateur')">
                    <span>Administrateur</span> 
                </p>

                <p routerLink="/dashboard/parametres/offres" [class]="isSelectedRoute('/dashboard/parametres/offres')">
                    <span>Offres</span> 
                </p>

                <p routerLink="/dashboard/parametres/offres" [class]="isSelectedRoute('/dashboard/parametres/offres')">
                    <span>Types Offres</span> 
                </p>
          }

               

             
    </div>
    `,
})
export default class AsidebarComponent implements OnInit  {
    

     private router = inject(Router);
     private destroyRef = inject(DestroyRef);
     private cdr = inject(ChangeDetectorRef);
     tmpSelectedRoute = "";


     ngOnInit(): void {
          console.log('Current URL:', this.router.url);
          this.tmpSelectedRoute  = this.router.url
          this.router.events.pipe(
               takeUntilDestroyed(this.destroyRef),
               filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
             ).subscribe((event: NavigationEnd) => {
               console.log('Current URL:', event.urlAfterRedirects);
               this.tmpSelectedRoute  = event.urlAfterRedirects
               this.cdr.detectChanges()
             });
     }

     isSelectedRoute = (route: string) : string => {
          let basicCssClass = "cursor-pointer px-3 text-white py-3 flex flex-row gap-3 items-center";
          return route == this.tmpSelectedRoute ? basicCssClass + " border-b-2 border-red " : basicCssClass
     }
     

     containsRoute = (route: string) : boolean => {
          return  this.tmpSelectedRoute.includes(route)
     }

}

import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from "@angular/core";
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

               <p class="px-3 text-white py-3 flex flex-row gap-3 items-center">
                    <span>Administrateur</span> 
                </p>
                <p class="px-3 text-white py-3 flex flex-row gap-3 items-center">
                    <span>Clients</span> 
                </p>
                <p class="border-b-2 border-red px-3 text-white py-3 flex flex-row gap-3 items-center">
                    <span>Agences</span> 
                </p>
 <!--
       <div routerLink="/dashboard" [class]=" isSelectedRoute('/dashboard') ">
       <span>
       <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 512 512"><rect width="48" height="160" x="64" y="320" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" rx="8" ry="8"/><rect width="48" height="256" x="288" y="224" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" rx="8" ry="8"/><rect width="48" height="368" x="400" y="112" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" rx="8" ry="8"/><rect width="48" height="448" x="176" y="32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" rx="8" ry="8"/></svg>
       </span>     
       <span>Dashboard</span>
       </div>
       

       <p class="px-3 font-men text-xs mb-3 mt-6 uppercase">utilisateurs</p>
     
       
       <div routerLink="/dashboard/administrateur" [class]="isSelectedRoute('/dashboard/administrateur')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 36 36"><path fill="currentColor" d="M14.68 14.81a6.76 6.76 0 1 1 6.76-6.75a6.77 6.77 0 0 1-6.76 6.75m0-11.51a4.76 4.76 0 1 0 4.76 4.76a4.76 4.76 0 0 0-4.76-4.76" class="clr-i-outline clr-i-outline-path-1"/><path fill="currentColor" d="M16.42 31.68A2.14 2.14 0 0 1 15.8 30H4v-5.78a14.8 14.8 0 0 1 11.09-4.68h.72a2.2 2.2 0 0 1 .62-1.85l.12-.11c-.47 0-1-.06-1.46-.06A16.47 16.47 0 0 0 2.2 23.26a1 1 0 0 0-.2.6V30a2 2 0 0 0 2 2h12.7Z" class="clr-i-outline clr-i-outline-path-2"/><path fill="currentColor" d="M26.87 16.29a.4.4 0 0 1 .15 0a.4.4 0 0 0-.15 0" class="clr-i-outline clr-i-outline-path-3"/><path fill="currentColor" d="m33.68 23.32l-2-.61a7.2 7.2 0 0 0-.58-1.41l1-1.86A.38.38 0 0 0 32 19l-1.45-1.45a.36.36 0 0 0-.44-.07l-1.84 1a7 7 0 0 0-1.43-.61l-.61-2a.36.36 0 0 0-.36-.24h-2.05a.36.36 0 0 0-.35.26l-.61 2a7 7 0 0 0-1.44.6l-1.82-1a.35.35 0 0 0-.43.07L17.69 19a.38.38 0 0 0-.06.44l1 1.82a6.8 6.8 0 0 0-.63 1.43l-2 .6a.36.36 0 0 0-.26.35v2.05A.35.35 0 0 0 16 26l2 .61a7 7 0 0 0 .6 1.41l-1 1.91a.36.36 0 0 0 .06.43l1.45 1.45a.38.38 0 0 0 .44.07l1.87-1a7 7 0 0 0 1.4.57l.6 2a.38.38 0 0 0 .35.26h2.05a.37.37 0 0 0 .35-.26l.61-2.05a7 7 0 0 0 1.38-.57l1.89 1a.36.36 0 0 0 .43-.07L32 30.4a.35.35 0 0 0 0-.4l-1-1.88a7 7 0 0 0 .58-1.39l2-.61a.36.36 0 0 0 .26-.35v-2.1a.36.36 0 0 0-.16-.35M24.85 28a3.34 3.34 0 1 1 3.33-3.33A3.34 3.34 0 0 1 24.85 28" class="clr-i-outline clr-i-outline-path-4"/><path fill="none" d="M0 0h36v36H0z"/></svg>
            </span>
            <span >Administrateur</span>
       </div>
       <div routerLink="/dashboard/client" [class]="isSelectedRoute('/dashboard/client')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 32 32"><g fill="currentColor"><path d="M12.155 8.69c.11.15.27.22.44.22c.11 0 .22-.03.32-.11l.01-.007c.08-.051.56-.367 1.25-.283c.3.04.57-.18.61-.47c.03-.3-.18-.57-.48-.61c-1.19-.14-2.02.48-2.05.51a.53.53 0 0 0-.1.75m7.26.22c-.11 0-.23-.04-.33-.11l-.004-.002a1.87 1.87 0 0 0-1.256-.288a.55.55 0 0 1-.13-1.09c1.2-.14 2.02.48 2.05.51c.24.18.28.53.1.77c-.11.14-.27.21-.43.21m-4.31 3.13l.52-1.67c.12-.36.63-.36.75 0l.51 1.67c.1.34-.15.69-.51.69h-.76c-.36 0-.62-.35-.51-.69m.89 1.67c-.54 0-1.04-.13-1.47-.35c-.14-.08-.3.09-.21.23c.36.55.97.91 1.68.91s1.32-.36 1.68-.91c.09-.14-.07-.3-.21-.23c-.43.22-.93.35-1.47.35m-3.73-3.37c.15-.6.7-1.05 1.35-1.05c.68 0 1.24.49 1.37 1.12c.02.14-.09.27-.23.27h-.078a1 1 0 0 0 .028-.23a.877.877 0 0 0-.88-.89a.892.892 0 0 0-.862 1.12h-.428a.28.28 0 0 1-.27-.34m7.47 0c-.15-.6-.7-1.05-1.35-1.05c-.68 0-1.24.49-1.37 1.12c-.02.14.09.27.23.27h.078a1 1 0 0 1-.028-.23c-.01-.49.39-.89.88-.89a.892.892 0 0 1 .862 1.12h.428c.18 0 .31-.17.27-.34"/><path d="M14.335 10.45a.512.512 0 0 0-.705-.47a.16.16 0 1 1-.24.206a.5.5 0 0 0-.015.504h.9q.06-.12.06-.24M18 9.971a.512.512 0 0 1 .625.719h-.9a.51.51 0 0 1 .031-.53a.16.16 0 1 0 .244-.189"/><path d="M26.985 31.013H5a1 1 0 0 1-1-1c0-1.8 0-5.529 1.007-8.1a12.08 12.08 0 0 1 5.048-6.138a4.3 4.3 0 0 1-.381-1.383l-.13-1.712a2.65 2.65 0 0 1-.964-2.034a2.6 2.6 0 0 1 .57-1.639l-.434-2.382a2.95 2.95 0 0 1 1.587-3.169l.42-.21q.308-.15.55-.393l1.013-1a2.865 2.865 0 0 1 3.25-.578c.305.096.633.09.933-.019a3.26 3.26 0 0 1 3.4.775l.819.82q.248.237.551.392l.42.21a2.94 2.94 0 0 1 1.559 3.177l-.428 2.347a2.627 2.627 0 0 1-.377 3.71l-.127 1.674a4.5 4.5 0 0 1-.456 1.562a11.97 11.97 0 0 1 4.882 5.992a20.7 20.7 0 0 1 1.27 8.095a1 1 0 0 1-.997 1.003m-10.735-2h9.731a17.3 17.3 0 0 0-1.132-6.373a9.76 9.76 0 0 0-4.974-5.492q.135.51.136 1.062v5.945a1.26 1.26 0 1 1-.982.009V18.21q-.002-.486-.135-.93a4 4 0 0 1-.577.161l-2.037 4.74l-.005.019a.3.3 0 0 0-.015.09h-.01zm-.41-10.443c.782 0 1.464-.427 1.825-1.06h-3.27q-.198 0-.391-.02a2.1 2.1 0 0 0 1.836 1.08m1.755-2.06c.445 0 .865-.104 1.236-.293l.486-.319a3 3 0 0 0 .322-.315c.363-.422.605-.969.668-1.595l.38-5.413a.41.41 0 0 0-.138-.326l-.214-.183a1.67 1.67 0 0 1-.56-1.256v-.86q-.002-.024-.007-.027l-.004-.003l-.01-.005c-.608-.151-1.927-.415-3.77-.415c-1.837 0-3.154.262-3.763.414a.04.04 0 0 0-.016.014a.04.04 0 0 0-.01.022v.87c0 .465-.196.935-.56 1.256l-.008.007l-.182.153a.44.44 0 0 0-.141.35l.38 5.402c.148 1.488 1.307 2.522 2.711 2.522zm-4.234.857a3.7 3.7 0 0 1-.624-.242c-.12.339-.187.704-.187 1.085v1.564a2.69 2.69 0 0 1 2.2 2.646v3.63c0 .361-.29.65-.65.65h-.93a.49.49 0 1 1 0-.98h.6v-3.3a1.71 1.71 0 0 0-3.42 0v3.3h.67a.49.49 0 0 1 0 .98h-1a.65.65 0 0 1-.65-.65v-3.63c0-1.323.952-2.415 2.2-2.646V18.21q0-.535.127-1.033a9.8 9.8 0 0 0-4.828 5.466a20 20 0 0 0-.864 6.37h9.455V25.88h-.01v-3.59a.4.4 0 0 0-.02-.11z"/></g></svg>
            </span>
            <span>Clients</span>
       </div>

       <div routerLink="/dashboard/agence" [class]="isSelectedRoute('/dashboard/agence')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 32 32"><g fill="currentColor"><path d="M12.155 8.69c.11.15.27.22.44.22c.11 0 .22-.03.32-.11l.01-.007c.08-.051.56-.367 1.25-.283c.3.04.57-.18.61-.47c.03-.3-.18-.57-.48-.61c-1.19-.14-2.02.48-2.05.51a.53.53 0 0 0-.1.75m7.26.22c-.11 0-.23-.04-.33-.11l-.004-.002a1.87 1.87 0 0 0-1.256-.288a.55.55 0 0 1-.13-1.09c1.2-.14 2.02.48 2.05.51c.24.18.28.53.1.77c-.11.14-.27.21-.43.21m-4.31 3.13l.52-1.67c.12-.36.63-.36.75 0l.51 1.67c.1.34-.15.69-.51.69h-.76c-.36 0-.62-.35-.51-.69m.89 1.67c-.54 0-1.04-.13-1.47-.35c-.14-.08-.3.09-.21.23c.36.55.97.91 1.68.91s1.32-.36 1.68-.91c.09-.14-.07-.3-.21-.23c-.43.22-.93.35-1.47.35m-3.73-3.37c.15-.6.7-1.05 1.35-1.05c.68 0 1.24.49 1.37 1.12c.02.14-.09.27-.23.27h-.078a1 1 0 0 0 .028-.23a.877.877 0 0 0-.88-.89a.892.892 0 0 0-.862 1.12h-.428a.28.28 0 0 1-.27-.34m7.47 0c-.15-.6-.7-1.05-1.35-1.05c-.68 0-1.24.49-1.37 1.12c-.02.14.09.27.23.27h.078a1 1 0 0 1-.028-.23c-.01-.49.39-.89.88-.89a.892.892 0 0 1 .862 1.12h.428c.18 0 .31-.17.27-.34"/><path d="M14.335 10.45a.512.512 0 0 0-.705-.47a.16.16 0 1 1-.24.206a.5.5 0 0 0-.015.504h.9q.06-.12.06-.24M18 9.971a.512.512 0 0 1 .625.719h-.9a.51.51 0 0 1 .031-.53a.16.16 0 1 0 .244-.189"/><path d="M26.985 31.013H5a1 1 0 0 1-1-1c0-1.8 0-5.529 1.007-8.1a12.08 12.08 0 0 1 5.048-6.138a4.3 4.3 0 0 1-.381-1.383l-.13-1.712a2.65 2.65 0 0 1-.964-2.034a2.6 2.6 0 0 1 .57-1.639l-.434-2.382a2.95 2.95 0 0 1 1.587-3.169l.42-.21q.308-.15.55-.393l1.013-1a2.865 2.865 0 0 1 3.25-.578c.305.096.633.09.933-.019a3.26 3.26 0 0 1 3.4.775l.819.82q.248.237.551.392l.42.21a2.94 2.94 0 0 1 1.559 3.177l-.428 2.347a2.627 2.627 0 0 1-.377 3.71l-.127 1.674a4.5 4.5 0 0 1-.456 1.562a11.97 11.97 0 0 1 4.882 5.992a20.7 20.7 0 0 1 1.27 8.095a1 1 0 0 1-.997 1.003m-10.735-2h9.731a17.3 17.3 0 0 0-1.132-6.373a9.76 9.76 0 0 0-4.974-5.492q.135.51.136 1.062v5.945a1.26 1.26 0 1 1-.982.009V18.21q-.002-.486-.135-.93a4 4 0 0 1-.577.161l-2.037 4.74l-.005.019a.3.3 0 0 0-.015.09h-.01zm-.41-10.443c.782 0 1.464-.427 1.825-1.06h-3.27q-.198 0-.391-.02a2.1 2.1 0 0 0 1.836 1.08m1.755-2.06c.445 0 .865-.104 1.236-.293l.486-.319a3 3 0 0 0 .322-.315c.363-.422.605-.969.668-1.595l.38-5.413a.41.41 0 0 0-.138-.326l-.214-.183a1.67 1.67 0 0 1-.56-1.256v-.86q-.002-.024-.007-.027l-.004-.003l-.01-.005c-.608-.151-1.927-.415-3.77-.415c-1.837 0-3.154.262-3.763.414a.04.04 0 0 0-.016.014a.04.04 0 0 0-.01.022v.87c0 .465-.196.935-.56 1.256l-.008.007l-.182.153a.44.44 0 0 0-.141.35l.38 5.402c.148 1.488 1.307 2.522 2.711 2.522zm-4.234.857a3.7 3.7 0 0 1-.624-.242c-.12.339-.187.704-.187 1.085v1.564a2.69 2.69 0 0 1 2.2 2.646v3.63c0 .361-.29.65-.65.65h-.93a.49.49 0 1 1 0-.98h.6v-3.3a1.71 1.71 0 0 0-3.42 0v3.3h.67a.49.49 0 0 1 0 .98h-1a.65.65 0 0 1-.65-.65v-3.63c0-1.323.952-2.415 2.2-2.646V18.21q0-.535.127-1.033a9.8 9.8 0 0 0-4.828 5.466a20 20 0 0 0-.864 6.37h9.455V25.88h-.01v-3.59a.4.4 0 0 0-.02-.11z"/></g></svg>
            </span>
            <span>Agences</span>
       </div>
    
       Soins -->
        <!--
       <p class="px-3 font-men text-xs mb-3 mt-6 uppercase">propiétés</p>
      
       <div routerLink="/dashboard/propriete/liste" [class]="isSelectedRoute('/dashboard/propriete/liste')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M17 11h2v2h-2v2h2v2h-2v2h4V5h-9v1.4l5 3.57zm0-4h2v2h-2z" opacity=".3"/><path fill="currentColor" d="M10 3v1.97l.96.69L12 6.4V5h9v14h-4v2h6V3z"/><path fill="currentColor" d="M3 12v7h2v-5h6v5h2v-7L8 8.5z" opacity=".3"/><path fill="currentColor" d="M17 7h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zM1 11v10h6v-5h2v5h6V11L8 6zm12 8h-2v-5H5v5H3v-7l5-3.5l5 3.5z"/></svg></span>
            <span>Propriétés</span>
       </div>

       <div routerLink="/dashboard/propriete/type" [class]="isSelectedRoute('/dashboard/propriete/type')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M17 11h2v2h-2v2h2v2h-2v2h4V5h-9v1.4l5 3.57zm0-4h2v2h-2z" opacity=".3"/><path fill="currentColor" d="M10 3v1.97l.96.69L12 6.4V5h9v14h-4v2h6V3z"/><path fill="currentColor" d="M3 12v7h2v-5h6v5h2v-7L8 8.5z" opacity=".3"/><path fill="currentColor" d="M17 7h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zM1 11v10h6v-5h2v5h6V11L8 6zm12 8h-2v-5H5v5H3v-7l5-3.5l5 3.5z"/></svg></span>
            <span>Type de Propriétés</span>
       </div>

       <div routerLink="/dashboard/propriete/commodites" [class]="isSelectedRoute('/dashboard/propriete/commodites')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><g fill="none" fill-rule="evenodd"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"/><path fill="currentColor" d="M13.228 2.688a2 2 0 0 0-2.456 0l-8.384 6.52C1.636 9.795 2.05 11 3.003 11h1.092l.82 8.199A2 2 0 0 0 6.905 21h10.19a2 2 0 0 0 1.99-1.801l.82-8.199h1.092c.952 0 1.368-1.205.615-1.791l-8.384-6.52ZM5.996 9.91a1 1 0 0 0-.37-.684L12 4.267l6.374 4.958a1 1 0 0 0-.37.684L17.095 19H6.905zM10.5 13a1.5 1.5 0 1 1 3 0a1.5 1.5 0 0 1-3 0M12 9.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7"/></g></svg></span>
            
            <span>Commodités</span>
       </div>
      <div routerLink="/dashboard/propriete/caracteristiques" [class]="isSelectedRoute('/dashboard/propriete/caracteristiques')">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="m21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42M13 20.01L4 11V4h7v-.01l9 9z"/><circle cx="6.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
            </span>
            <span>Caractéristiques</span>
       </div> -->
      

 

 <!--
       <p class="px-3 font-men text-xs mb-3 mt-6 uppercase">parametres</p>
     
      
    -->
        
    </div>
    `,
})
export default class AsidebarComponent implements OnInit  {
    

     private router = inject(Router);
     private destroyRef = inject(DestroyRef);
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
             });
     }

     isSelectedRoute = (route: string) : string => {
          let basicCssClass = "cursor-pointer font-dm flex flex-row py-2 px-6 gap-3 items-center hover:text-gray-100 hover:bg-[#392e44]";
          return route == this.tmpSelectedRoute ? basicCssClass + " bg-[var(--selected-menu-color)]" : basicCssClass
     }

}
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CustomAssetLinks } from "../../shared/utils/CustomAssetsLinks";

@Component({
     selector: 'app-navbar',
     standalone: true,
     changeDetection: ChangeDetectionStrategy.OnPush,
     template: `
    <div class="flex flex-row h-[80px] items-center px-14 justify-between">

          <div class="flex flex-row items-center">
               <img [src]="logo" class="w-32 mr-16"/>

               <span class="pt-1 text-gray-500 font-semibold text-base mr-5"> Tableau de bord</span>
               
               <span class="pt-1 text-black font-semibold text-base mr-5"> Gestion des clients</span>

               <span class="pt-1 text-gray-500 font-semibold text-base mr-5"> Gestion des propriétés</span>

               <span class="pt-1 text-gray-500 font-semibold text-base mr-5"> Paramétrage de la plateforme</span>
               
          </div>
          
          <div class="flex flex-row items-center">

          <span class="mr-5">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256"><path fill="currentColor" d="M221.8 175.94c-5.55-9.56-13.8-36.61-13.8-71.94a80 80 0 1 0-160 0c0 35.34-8.26 62.38-13.81 71.94A16 16 0 0 0 48 200h40.81a40 40 0 0 0 78.38 0H208a16 16 0 0 0 13.8-24.06M128 216a24 24 0 0 1-22.62-16h45.24A24 24 0 0 1 128 216m-80-32c7.7-13.24 16-43.92 16-80a64 64 0 1 1 128 0c0 36.05 8.28 66.73 16 80Z"/></svg>
          </span>
              
          <span class="text-base font-semibold text-gray-500 mr-10">Admin Daniel</span>

          <span class="text-red-600 font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2a9.99 9.99 0 0 1 8 4h-2.71a8 8 0 1 0 .001 12h2.71A9.99 9.99 0 0 1 12 22m7-6v-3h-8v-2h8V8l5 4z"/></svg>
          </span>

          
          </div>
    </div>
    `,
})
export default class NavbarComponent {
     logo = CustomAssetLinks.logoMain
}
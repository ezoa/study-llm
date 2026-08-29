import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CustomAssetLinks } from "../../shared/utils/CustomAssetsLinks";

@Component({
     selector: 'app-navbar',
     standalone: true,
     changeDetection: ChangeDetectionStrategy.OnPush,
     template: `
    <div class="flex flex-row h-[52px] items-center px-10 justify-between shadow-sm bg-[var(--primary-color)] text-white">

          <div class="flex flex-row items-center">
               <img [src]="logo" class="w-24"/>
               
          </div>
          
          <div class="flex flex-row items-center">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256"><path fill="currentColor" d="M221.8 175.94c-5.55-9.56-13.8-36.61-13.8-71.94a80 80 0 1 0-160 0c0 35.34-8.26 62.38-13.81 71.94A16 16 0 0 0 48 200h40.81a40 40 0 0 0 78.38 0H208a16 16 0 0 0 13.8-24.06M128 216a24 24 0 0 1-22.62-16h45.24A24 24 0 0 1 128 216m-80-32c7.7-13.24 16-43.92 16-80a64 64 0 1 1 128 0c0 36.05 8.28 66.73 16 80Z"/></svg>

               <button class="ml-4 border border-gray-400 rounded shadow py-1 px-3 ">
                    <span class="text-[12px]">Admin Daniel</span>
               </button>
          </div>
    </div>
    `,
})
export default class NavbarComponent {
     logo = CustomAssetLinks.logoMain
}
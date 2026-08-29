import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { CustomAssetLinks } from "../shared/utils/CustomAssetsLinks";

@Component({
    selector: 'session-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet],
    styles: [`
        .calculated-width {
          width: calc(100% - 280px);
        }
      `],
    template: `
    <main class="h-full w-full flex flex-row p-10  bg-[var(--secondary-color)] grid place-items-center">
        <div class="rounded-xl shadow-xs border min-w-[420px] w-[30%] bg-white p-10">
             <router-outlet></router-outlet>
        </div>

    <!-- 
        <div class="p-10 grid place-items-center w-[70%] ">
            <img [src]="logo" class="w-64 rounded-xl shadow border border-black"/>
        </div>-->
    </main>
    `,
})
export default class SessionLayout {
    logo = CustomAssetLinks.logoMain
}
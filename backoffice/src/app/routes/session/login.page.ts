import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzNotificationModule } from "ng-zorro-antd/notification";
import { NzModalModule } from "ng-zorro-antd/modal";
import LoginForm from "./forms/login.form";
import { CustomAssetLinks } from "../../shared/utils/CustomAssetsLinks";

@Component({
    selector: 'app-login-page',
    standalone: true,
    imports: [LoginForm, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>
        <div class="mt-5 grid place-items-center">
              <!--   <img [src]="logo" class="w-64 rounded-xl shadow border border-black"/>-->
        </div>
        <section class="h-[70vh] grid place-items-center">
            <app-login-form></app-login-form>
        </section>
       <div class="flex flex-row items-center justify-between">
       <span class="text-gray-400">Danncn</span>
       <span class="text-gray-400">2025</span>
       </div>
    </main>
    `,
})
export default class AdministrateurPage {
    logo = CustomAssetLinks.logoMain
}
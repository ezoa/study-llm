import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzTableModule } from "ng-zorro-antd/table";
import { Subscription } from "rxjs";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import AdministrateurForm from "./forms/login.form";
import { NzModalModule, NzModalService } from "ng-zorro-antd/modal";
import LoginForm from "./forms/login.form";

@Component({
    selector: 'app-login-page',
    standalone: true,
    imports: [LoginForm, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>
        <section class="h-[80vh] grid place-items-center">
            <app-login-form></app-login-form>
        </section>
        <p class="justify-self-end text-gray-400">
        Dannio - 2024 
        </p>
    </main>
    `,
})
export default class AdministrateurPage {

}
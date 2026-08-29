import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import NavbarComponent from "../components/navbar/navbar.component";
import AsidebarComponent from "../components/aside-bar/aside-bar.component";

@Component({
    selector: 'dashboard-layout',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, RouterOutlet, NavbarComponent, AsidebarComponent],
    styles: [`
        .calculated-width {
          width: calc(100% - 250px);
        }

        .calculated-height {
          height: calc(100vh - 52px);
        }
      `],
    template: `
    <main class="h-full w-full ">
        <app-navbar></app-navbar>
        <section class="flex flex-row calculated-height">
            <div class="w-[250px] border-r bg-[#493D55] text-white">
                <app-asidebar></app-asidebar>
            </div>
            <div class="calculated-width px-6 pt-10 bg-[#E7EAEB] overflow-y-auto">
                <router-outlet></router-outlet>
            </div>
        </section>
       
    </main>
    `,
})
export default class DashboardLayout {
    // bg-[#293350]
}
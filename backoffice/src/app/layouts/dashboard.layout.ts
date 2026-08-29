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
        .calculated-height {
          height: calc(100vh - 180px);
        }
      `],
    template: `
    <main class="h-full w-full  bg-[var(--secondary-color)] ">
        <app-navbar></app-navbar>
        <app-asidebar></app-asidebar>

        <section class="w-full calculated-height px-[13vw] mx-auto overflow-y-auto">
            <router-outlet></router-outlet>
        </section>
       
    </main>
    `,
})
export default class DashboardLayout {
    // bg-[#293350]
}
import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    selector: 'dashboard-page',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main class="w-full h-screen">
        
    <h1 class="text-2xl">Tableau de bord</h1>
    </main>
    `,
})
export default class DashboardPage {

}
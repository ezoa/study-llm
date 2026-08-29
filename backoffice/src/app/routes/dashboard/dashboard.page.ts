import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    selector: 'dashboard-page',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main class="w-full h-screen">
        <h1 class="text-3xl mb-10">Tableau de bord</h1>

        <section class="grid grid-cols-4 gap-7">

        <div class="col-span-1 bg-white rounded-lg h-[150px] p-8 flex flex-col">
            <h2 class="text-xl">Nombre de clients</h2>
            <span class="text-3xl font-bold">100</span>
        </div>
        <div class="col-span-1 bg-white rounded-lg h-[150px] p-8 flex flex-col">
            <h2 class="text-xl">Nombre de propriétés</h2>
            <span class="text-3xl font-bold">100</span>
        </div>
        <div class="col-span-1 bg-white rounded-lg h-[150px] p-8 flex flex-col">
            <h2 class="text-xl">Nombre de visites</h2>
            <span class="text-3xl font-bold">100</span>
        </div>
        <div class="col-span-1 bg-white rounded-lg h-[150px] p-8 flex flex-col">
            <h2 class="text-xl">Nombre de reservations</h2>
            <span class="text-3xl font-bold">100</span>
        </div>

        </section>
    </main>
    `,
})
export default class DashboardPage {

}
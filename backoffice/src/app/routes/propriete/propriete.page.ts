import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, Signal, signal } from
    "@angular/core";
import { NzEmptyModule } from "ng-zorro-antd/empty";
import { NzPopconfirmModule } from "ng-zorro-antd/popconfirm";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { TableModule } from 'primeng/table';
import { ProprietesService } from "./services/propriete.service";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalService } from "ng-zorro-antd/modal";
import { IPropertyDto } from "../../shared/models/propriete.models";
import { DefaultMessage } from "../../core/messages/DefaultMessage";
import { FormsModule } from "@angular/forms";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FunctionUtils } from "../../shared/utils/function.utils";
import { RouterLink } from "@angular/router";
import { TYPE_AFFICHAGE } from "../../shared/enums/type-affichage.enum";
import { TYPE_DISPONIBILITE } from "../../shared/enums/type-disponibilite.enum";


@Component({
    selector: 'app-propriete-page',
    standalone: true,
    imports: [RouterLink, TableModule, FormsModule, NzPopconfirmModule, NzEmptyModule, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>
        <!-- Header -->
        <h4 class="text-2xl font-dm-sans font-bold">Proprietes</h4>
        <p class="font-dm">Gestion des proprietés de la plateforme</p>
    
        <div class="w-full bg-white mt-5 flex flex-row">
            <p class="px-3 bg-[#493D55] text-white py-3 flex flex-row gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                    <path fill="currentColor"
                        d="M6 19h3v-5q0-.425.288-.712T10 13h4q.425 0 .713.288T15 14v5h3v-9l-6-4.5L6 10zm-2 0v-9q0-.475.213-.9t.587-.7l6-4.5q.525-.4 1.2-.4t1.2.4l6 4.5q.375.275.588.7T20 10v9q0 .825-.588 1.413T18 21h-4q-.425 0-.712-.288T13 20v-5h-2v5q0 .425-.288.713T10 21H6q-.825 0-1.412-.587T4 19m8-6.75" />
                </svg>
                <span>Dashboard</span>
            </p>

            <p class="px-3 text-black py-3 flex flex-row gap-3 items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg>
            <span>Gestion des proprietes</span> 
            </p>

            <p class="px-3 text-black py-3 flex flex-row gap-3 items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg><span>Proprietes</span> 
            </p>
        </div>
    
    
        <section class="bg-white shadow">

            <div class="mt-10 flex flex-row items-center justify-between">
                <div
                    class="flex flex-row items-center gap-3 py-2.5 px-2.5 border border-gray-200 text-gray-400 rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                            stroke-width="1.5" d="M17.5 17.5L22 22m-2-11a9 9 0 1 0-18 0a9 9 0 0 0 18 0"
                            color="currentColor" />
                    </svg>
                    <input [(ngModel)]="searchTerm" class="text-black outline-none bg-transparent min-w-[200px]"
                        placeholder="Rechercher par contact..." />
                </div>
                <button [routerLink]="['/dashboard/propriete/form']"
                    class="border border-gray-300 text-gray-500 flex flex-row py-2.5 px-2.5 font-mont hover:text-black">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
                    </svg>
                    <span class="ml-2 font-dm-sans"> Ajouter une proprieté</span>
                </button>
            </div>
    
            <div class="border pt-8">
                @if(listPropriete().length > 0) {
                <p-table [value]="listFilteredPropriete()"
                    styleClass="font-dm p-datatable-sm p-datatable-gridlines text-[12px]"
                    [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template pTemplate="header">
                        <tr class="uppercase">
                            
                        <th class="bg-white py-1.5 text-black pl-3">Image</th>
                            <th class="bg-white py-1.5 text-black pl-3">Titre</th>
    
                            <th class="bg-white py-1.5 text-black pl-3">type de propriete</th>
                            <th class="bg-white py-1.5 text-black pl-3">Type d'affichage</th>
                            
                            <th class="bg-white py-1.5 text-black pl-3">Statut</th>
                            <th class="bg-white py-1.5 text-black pl-3">Ville</th>
                            
                            <th class="bg-white py-1.5 text-black pl-3">Prix</th>
                            <th class="bg-white py-1.5 text-black pl-3">Date de création</th>
                            <th class="bg-white py-1.5 text-black pl-3">Actions</th>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="body" let-data>
                        <tr class="border-t">
                            <td> <img [src]="getImage(data.images[0])" alt="img house" class="max-h-20"></td>
                            <td>{{data.title}}</td>
                            <td>{{data.propertyType.title}}</td>
                            <td>{{mapListingType(data.listingType)}} </td>
                            <td>{{mapStatus(data.status)}} </td>
                            <td>{{data.city.title}} </td>
                        
                            <td >
                              <div class="grid place-items-center ">
                              <span>Achat : {{data.price ?? 'Non défini'}} </span>
                              <span class="text-gray-400">Location : {{data.rentalPrice  ?? 'Non défini'}} </span>
                              </div>
                            </td>
                        
                            <td>{{data.createdAt}}</td>
                            <td class="flex flex-row gap-2">
                                <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr"
                                    nzPopconfirmPlacement="topLeft" [nzPopconfirmTitle]="deleteConfirm(data.firstName)"
                                    (nzOnConfirm)="delete(data)"
                                    class="border border-red-300 text-red-400 px-2 py-1 rounded">Supprimer</button>
                            </td>
                        </tr>
                    </ng-template>
                </p-table>
                } @else {
                <div class="p-10">
                    <nz-empty></nz-empty>
                </div>
                }
            </div>
    
        </section>
    
    </main>
    `,
})
export default class ProprietePage implements OnInit {
    // services
    private proprieteService = inject(ProprietesService);
    private notificationService = inject(NzNotificationService);
    private destroyRef = inject(DestroyRef);

    // variables

    // fetching variables
    searchTerm = signal<string>('');
    listPropriete: any = signal<IPropertyDto[]>([]);
    listFilteredPropriete: any = computed(() => {
        const term = this.searchTerm().toLowerCase();
        return this.listPropriete().filter((role: IPropertyDto) => role?.title?.toLowerCase().includes(term));
    });


    // methods
    ngOnInit() {
        this.getProprietes()
    }


    mapListingType(value : string) {
        return Object.values(TYPE_AFFICHAGE).filter(x =>  x.value == value).at(0)?.text
    }

    mapStatus(value : string) {
        return Object.values(TYPE_DISPONIBILITE).filter(x => x.value == value).at(0)?.text
    }


   


    update(role: IPropertyDto) {
       this.proprieteService.update(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                this.notificationService.success("Succes", 'Le client a bien été modifié');
                this.getProprietes();
               }
            }
        });
    }

    deleteConfirm = (label: string) => DefaultMessage.deleteConfirm + label

    delete(role: IPropertyDto) {
        this.proprieteService.delete(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'Le client a bien été supprimé');
                this.getProprietes();
            }
        });
    }



    getProprietes() {
        console.log("start get client");
        this.proprieteService.getAll()
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.listPropriete.set(data != null ? data : []);
                console.log(this.listPropriete());
            }
        });
    }



    getImage(imgLink : string) {
        return imgLink ? imgLink.replace("minio","https://minio.baracah.com") : ''
    }

}
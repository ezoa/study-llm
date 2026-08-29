import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, Signal, signal } from
    "@angular/core";
import { NzEmptyModule } from "ng-zorro-antd/empty";
import { NzPopconfirmModule } from "ng-zorro-antd/popconfirm";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { TableModule } from 'primeng/table';
import { AgenceService } from "./services/agence.service";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalService } from "ng-zorro-antd/modal";
import { DefaultMessage } from "../../core/messages/DefaultMessage";
import { FormsModule } from "@angular/forms";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FunctionUtils } from "../../shared/utils/function.utils";
import AgenceForm from "./forms/agence.form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { IAgence } from "../../shared/models/client.models";


@Component({
    selector: 'app-agence-page',
    standalone: true,
    imports: [TableModule,NzSelectModule, FormsModule, NzPopconfirmModule, NzEmptyModule, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>


    <div class="w-full bg-white mb-5  flex-row">
            <p class="px-3 bg-[#493D55] text-white py-3 flex flex-row gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                    <path fill="currentColor"
                        d="M6 19h3v-5q0-.425.288-.712T10 13h4q.425 0 .713.288T15 14v5h3v-9l-6-4.5L6 10zm-2 0v-9q0-.475.213-.9t.587-.7l6-4.5q.525-.4 1.2-.4t1.2.4l6 4.5q.375.275.588.7T20 10v9q0 .825-.588 1.413T18 21h-4q-.425 0-.712-.288T13 20v-5h-2v5q0 .425-.288.713T10 21H6q-.825 0-1.412-.587T4 19m8-6.75" />
                </svg>
                <span>Dashboard</span>
            </p>

            <p class="px-3 text-black py-3 flex flex-row gap-3 items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg><span>Gestion des utilisateurs</span> 
            </p>

            <p class="px-3 text-black py-3 flex flex-row gap-3 items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg><span>Agences</span> 
            </p>
        </div>



        <!-- Header -->
        <h4 class="text-2xl font-dm-sans font-bold">Agences</h4>
        <p class="font-dm">Gestion des agences de la plateforme</p>

        <div class="my-5 ">
            <!-- search section filters -->
             <p class="mb-2">
                Statut de l'agence 
             </p>
            <nz-select 
            class="w-44"
            nzAllowClear
            nzPlaceHolder="Selectionner le statut"
            [(ngModel)]="selectedStatus"  
            (ngModelChange) = "getAgences($event)" >
                    <nz-option [nzValue]="true"  nzLabel="Active"  ></nz-option>
                    <nz-option [nzValue]="false" nzLabel="Inactive" ></nz-option>
                  </nz-select>
        </div>
    
    
        <section class="bg-white shadow rounded-xl p-5">

           <!--   <div class="mt-10 flex flex-row items-center justify-between">
                <div
                    class="flex flex-row items-center gap-3 py-2.5 px-2.5 border border-gray-200 text-gray-400 rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                            stroke-width="1.5" d="M17.5 17.5L22 22m-2-11a9 9 0 1 0-18 0a9 9 0 0 0 18 0"
                            color="currentColor" />
                    </svg>
                    <input [(ngModel)]="searchTerm"  class="text-black outline-none bg-transparent min-w-[200px]"
                        placeholder="Rechercher par contact..." />
                </div>
                <button (click)="_openModal()"
                    class="border border-gray-300 text-gray-500 flex flex-row py-2.5 px-2.5 font-mont hover:text-black">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
                    </svg>
                    <span class="ml-2 font-dm-sans"> Ajouter une agence</span>
                </button>
            </div>-->
    
            <div >
                @if(listAgence().length > 0) {
                <p-table [value]="listFilteredAdmins()"
                    styleClass="font-open p-datatable-sm p-datatable-gridlines text-[13.5px]"
                    [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template pTemplate="header">
                        <tr class="uppercase">
                            <th class="bg-white py-1.5 text-black pl-3">Noms</th>
    
                            <th class="bg-white py-1.5 text-black pl-3">Email</th>
                            <th class="bg-white py-1.5 text-black pl-3">Contact</th>
                            
                            <th class="bg-white py-1.5 text-black pl-3">Description</th>
                            <th class="bg-white py-1.5 text-black pl-3">Est Active ?</th>
                            <th class="bg-white py-1.5 text-black pl-3">Date de création</th>
                            <th class="bg-white py-1.5 text-black pl-3">Actions</th>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="body" let-data>
                        <tr class="border-t">
                            <td>{{data.title}}</td>
                            <td>{{data.email}}</td>
                            
                            <td>{{data.contact}}</td>
                            <td>{{data.description}}</td>
                        
                            <td>
                                @if(data.isActive) {
                                    <span class="bg-green-100 border border-green-500 px-3 py-1 rounded"> Active </span>
                                } @else {
                                    <span class="bg-grey-100 border border-grey-500 px-3 py-1 rounded"> Inactive </span>
                                }
                            </td>
                            <td>{{data.establismentDate | date: 'mediumDate':'':'fr'}}</td>
                        
                            <td class="flex flex-row gap-2">

                            @if (!data.isActive) {
                                <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr"
                                    nzPopconfirmPlacement="topLeft" [nzPopconfirmTitle]="activateConfirm(data.title)"
                                    (nzOnConfirm)="activateAgencyStatus(data)"
                                    class="border border-green-300 text-green-400 px-2 py-1 rounded">Activer</button>

                            }

                            
                                <button (click)="_openModal(data)"
                                    class="border border-gray-300 px-2 py-1 rounded">Modifier</button>
                                <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr"
                                    nzPopconfirmPlacement="topLeft" [nzPopconfirmTitle]="deleteConfirm(data.title)"
                                    (nzOnConfirm)="delete(data)"
                                    class="border border-red-300 text-red-400 px-2 py-1 rounded">Supprimer</button>

                                    @if (data.isActive) {
                                    <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr"
                                    nzPopconfirmPlacement="topLeft" [nzPopconfirmTitle]="desactivateConfirm(data.title)"
                                    (nzOnConfirm)="desactivateAgencyStatus(data)"
                                    class="border border-grey-300 text-grey-400 bg-gray-100 px-2 py-1 rounded">Desactiver</button>
                                }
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
export default class AgencePage implements OnInit {
    // services
    private agenceService = inject(AgenceService);
    private notificationService = inject(NzNotificationService);
    private modal = inject(NzModalService);
    private destroyRef = inject(DestroyRef);

    // variables

    // fetching variables
    selectedStatus  = signal<string>('');
    searchTerm = signal<string>('');
    listAgence: any = signal<IAgence[]>([]);
    listFilteredAdmins: any = computed(() => {
        const term = this.searchTerm().toLowerCase();
        return this.listAgence().filter((role: IAgence) => role?.email?.toLowerCase().includes(term));
    });


    // methods
    ngOnInit() {
        this.getAgences()
    }


    _openModal(data?: any) {
        const msgBtn: string = !data ? 'Ajouter' : 'Modifier';
        const title: string = !data
            ? 'Créer une agence'
            : 'Modifier une agence';
        const callback: any = !data
            ? (d: any) => this.add(d)
            : (d: any) => this.update(d);
        const modal = this.modal.create({
            nzTitle: title,
            nzWidth: 650,
            nzContent: AgenceForm,
        });
        const instance = modal.getContentComponent();
        instance.data = data
        instance.msgBtn = msgBtn
        modal.afterClose.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(result => {
            if (result != null) callback(result)
        });
    }


    add(role: IAgence) {
        this.agenceService.add(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                    this.notificationService.success("Succes", 'L\'agence a bien été ajoutée');
                    this.getAgences();
                }  
            }
        });
    }


    update(role: IAgence) {
       this.agenceService.update(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                this.notificationService.success("Succes", 'L\'agence a bien été modifiée');
                this.getAgences();
               }
            }
        });
    }

    deleteConfirm = (label: string) => DefaultMessage.deleteConfirm + label
    desactivateConfirm = (label: string) => DefaultMessage.dsactivateConfirm + label
    activateConfirm = (label: string) => DefaultMessage.activateConfirm + label

    delete(role: IAgence) {
        this.agenceService.delete(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'L\'agence a bien été supprimée');
                this.getAgences();
            }
        });
    }



    activateAgencyStatus(agency : IAgence) {
        this.selectedStatus.set('true');
        this.agenceService.activate(agency)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'L\'agence a bien été activée');
                this.getAgences(true);
            }
        });
    }


    
    desactivateAgencyStatus(agency : IAgence) {
        this.selectedStatus.set('false');
        this.agenceService.desactivate(agency)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'L\'agence a bien été désactivée');
                this.getAgences(false);
            }
        });
    }


    getAgences(status? : boolean) {
        console.log("start get agence with status : "+ status);
        this.agenceService.getAll(status)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.listAgence.set(data != null ? data : []);
                console.log(this.listAgence());
            }
        });
    }

}
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, Signal, signal } from
    "@angular/core";
import { NzEmptyModule } from "ng-zorro-antd/empty";
import { NzPopconfirmModule } from "ng-zorro-antd/popconfirm";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { TableModule } from 'primeng/table';
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalService } from "ng-zorro-antd/modal";
import { DefaultMessage } from "../../core/messages/DefaultMessage";
import { FormsModule } from "@angular/forms";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FunctionUtils } from "../../shared/utils/function.utils";
import CustomDefaultForm from "../../components/foms/custom-form.component";
import { IPropertyFeatureDto } from "../../shared/models/propriete.models";
import { CaracteristiqueService } from "./services/caracteristique.service";


@Component({
    selector: 'app-propriete-caracteristique-page',
    standalone: true,
    imports: [TableModule, FormsModule, NzPopconfirmModule, NzEmptyModule, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>
        <!-- Header -->
        <h4 class="text-2xl font-dm-sans font-bold">Caracteristique</h4>
        <p class="font-dm">Gestion des caracteristiques de proprietés</p>
    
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
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg><span>Caracteristiques</span> 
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
                        placeholder="Recherche ..." />
                </div>
                <button (click)="_openModal()"
                    class="border border-gray-300 text-gray-500 flex flex-row py-2.5 px-2.5 font-mont hover:text-black">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
                    </svg>
                    <span class="ml-2 font-dm-sans"> Ajouter une caracteristique</span>
                </button>
            </div>
    
            <div class="border pt-8">
                @if(listCaracteristique().length > 0) {
                <p-table [value]="listFilteredCaracteristique()"
                    styleClass="font-dm p-datatable-sm p-datatable-gridlines text-[12px]"
                    [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template pTemplate="header">
                        <tr class="uppercase">
                            <th class="bg-white py-1.5 text-black pl-3">Libelle</th>
    
                            <th class="bg-white py-1.5 text-black pl-3">Description</th>
                            <th class="bg-white py-1.5 text-black pl-3">Date de création</th>
                            <th class="bg-white py-1.5 text-black pl-3">Actions</th>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="body" let-data>
                        <tr class="border-t">
                            <td>{{data.title}}</td>
                            <td>{{data.description}}</td>
                        
                            <td>{{data.createdAt}}</td>
                            <td class="flex flex-row gap-2">
                                <button (click)="_openModal(data)"
                                    class="border border-gray-300 px-2 py-1 rounded">Modifier</button>
                                <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr"
                                    nzPopconfirmPlacement="topLeft" [nzPopconfirmTitle]="deleteConfirm(data.title)"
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
export default class CaracteristiquePage implements OnInit {
    // services
    private caracteristiqueService = inject(CaracteristiqueService);
    private notificationService = inject(NzNotificationService);
    private modal = inject(NzModalService);
    private destroyRef = inject(DestroyRef);

    // variables

    // fetching variables
    searchTerm = signal<string>('');
    listCaracteristique: any = signal<IPropertyFeatureDto[]>([]);
    listFilteredCaracteristique: any = computed(() => {
        const term = this.searchTerm().toLowerCase();
        return this.listCaracteristique().filter((caracteristique: IPropertyFeatureDto) => caracteristique?.title?.toLowerCase().includes(term));
    });


    // methods
    ngOnInit() {
        this.getCaracteristique()
    }


    _openModal(data?: any) {
        const msgBtn: string = !data ? 'Ajouter' : 'Modifier';
        const title: string = !data
            ? 'Créer une caractéristique'
            : 'Modifier une caractéristique';
        const callback: any = !data
            ? (d: any) => this.add(d)
            : (d: any) => this.update(d);
        const modal = this.modal.create({
            nzTitle: title,
            nzWidth: 650,
            nzContent: CustomDefaultForm,
        });
        const instance = modal.getContentComponent();
        instance.data = {
            ...data,
            label : data?.title
        }
        instance.msgBtn = msgBtn
        modal.afterClose.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(result => {
           
            if (result != null)  {
                let toSend : IPropertyFeatureDto = {
                    id : result?.id,
                    title : result?.label,
                    description : result?.description
                }
                callback(toSend)
            }
        });
    }


    add(caracteristique: IPropertyFeatureDto) {
        this.caracteristiqueService.add(caracteristique)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                    this.notificationService.success("Succes", 'La caractéristique a bien été ajoutée');
                    this.getCaracteristique();
                }  
            }
        });
    }


    update(caracteristique: IPropertyFeatureDto) {
       this.caracteristiqueService.update(caracteristique)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                this.notificationService.success("Succes", 'La caractéristique a bien été modifiée');
                this.getCaracteristique();
               }
            }
        });
    }

    deleteConfirm = (label: string) => DefaultMessage.deleteConfirm + label

    delete(caracteristique: IPropertyFeatureDto) {
        this.caracteristiqueService.delete(caracteristique)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'La caractéristique a bien été supprimée');
                this.getCaracteristique();
            }
        });
    }



    getCaracteristique() {
        console.log("start get caractéristique");
        this.caracteristiqueService.getAll()
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                this.listCaracteristique.set(data != null ? data : []);
                console.log(this.listCaracteristique());
            }
        });
    }

}
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, inject, OnDestroy, OnInit, Signal, signal } from
    "@angular/core";
import { NzEmptyModule } from "ng-zorro-antd/empty";
import { NzPopconfirmModule } from "ng-zorro-antd/popconfirm";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { TableModule } from 'primeng/table';
import { AdministrateurService } from "./services/administrateur.service";
import { Observable, Subscription } from "rxjs";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalService } from "ng-zorro-antd/modal";
import { AdministrateurRoleService } from "./services/administrateur-role.service";
import { IRole } from "../../shared/models/admin.models";
import AdminRoleForm from "./forms/administrateur-role.form";
import { DefaultMessage } from "../../core/messages/DefaultMessage";
import { FormsModule } from "@angular/forms";


@Component({
    selector: 'app-administrateur-role-page',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TableModule, FormsModule, NzPopconfirmModule, NzEmptyModule, NzDividerModule, CommonModule, NzNotificationModule, NzModalModule],
    template: `
<main>
    <!-- Header -->
    <h4 class="text-2xl font-dm-sans">Roles</h4>
    <p class="font-dm">Gestion des roles des administrateurs de la plateforme</p>

    <div class="mt-10 flex flex-row items-center justify-between">
        <div class="flex flex-row items-center gap-3 py-1.5 px-2.5 border border-gray-200 shadow text-gray-400 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="1.5" d="M17.5 17.5L22 22m-2-11a9 9 0 1 0-18 0a9 9 0 0 0 18 0" color="currentColor" />
            </svg>
            <input [(ngModel)]="searchTerm" class="text-black outline-none bg-transparent min-w-[200px]" placeholder="Rechercher un role..." />
        </div>
        <button (click)="_openModal()"
            class="border border-black shadow-md text-white bg-[#1A1C1E] flex flex-row py-1.5 px-2.5 rounded font-mont hover:bg-indigo-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                <path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
            </svg>
            <span class="ml-2 font-dm-sans"> Ajouter un role</span>
        </button>
    </div>

    <div class="mt-10 rounded-lg p-1 shadow border">
        @if(listRoles().length > 0) {
            <p-table [value]="listFilteredRoles()" styleClass="font-dm p-datatable-sm p-datatable-gridlines text-[12px]" [tableStyle]="{ 'min-width': '50rem' }">
            <ng-template pTemplate="header">
                <tr class="uppercase">
                    <th class="bg-white py-1.5 text-black">Nom</th>
                    <th class="bg-white py-1.5 text-black">Description</th>
                    <th class="bg-white py-1.5 text-black">Permissions</th>
                    <th class="bg-white py-1.5 text-black">Date de création</th>
                    <th class="bg-white py-1.5 text-black">Actions</th>
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-data>
                <tr class="border-t">
                    <td>{{data.label}}</td>
                    <td>{{data.description}}</td>
                    <td>{{data.permissions}}</td>
                    <td>{{data.createdAt}}</td>
                    <td class="flex flex-row gap-2">
                        <button (click)="_openModal(data)" class="border border-gray-300 px-2 rounded">Modifier</button>
                        <button nz-popconfirm nzCancelText="Non" nzOkText="Oui, je suis sûr" nzPopconfirmPlacement="topLeft"
                        [nzPopconfirmTitle]="deleteConfirm(data.label)" (nzOnConfirm)="delete(data)" 
                        class="border border-red-300 text-red-400 px-2 rounded">Supprimer</button>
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
</main>
`,
})
export default class AdministrateurRolePage implements OnInit, OnDestroy {
    // services
    private administrateurRoleService = inject(AdministrateurRoleService);
    private notificationService = inject(NzNotificationService);
    private modal = inject(NzModalService);

    // variables
    private unsubscribe: Subscription[] = [];

    // fetching variables
    searchTerm = signal<string>('');
    listRoles: any = signal<IRole[]>([]);
    listFilteredRoles: any = computed(() => {
        const term = this.searchTerm().toLowerCase();
        return this.listRoles().filter((role: IRole) => role?.label?.toLowerCase().includes(term));
    });


    // methods
    ngOnInit() {
        this.getRoleAdmins()
    }

    ngOnDestroy() {
        this.unsubscribe.forEach((sb) => sb.unsubscribe());
    }

    _openModal(data?: any) {
        const msgBtn: string = !data ? 'Ajouter' : 'Modifier';
        const title: string = !data
            ? 'Créer un role'
            : 'Modifier un role';
        const callback: any = !data
            ? (d: any) => this.add(d)
            : (d: any) => this.update(d);
        const modal = this.modal.create({
            nzTitle: title,
            nzWidth: 650,
            nzContent: AdminRoleForm,
        });
        const instance = modal.getContentComponent();
        instance.data = data
        instance.msgBtn = msgBtn
        const modalSubscr = modal.afterClose.subscribe(result => {
            if (result != null) callback(result)
        });
        this.unsubscribe.push(modalSubscr);
    }


    add(role: IRole) {
        const addSubscr = this.administrateurRoleService.add(role).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'Le role a bien été ajouté');
                this.getRoleAdmins();
            }
        });
        this.unsubscribe.push(addSubscr)
    }


    update(role: IRole) {
        const updSubscr = this.administrateurRoleService.update(role).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'Le role a bien été modifié');
                this.getRoleAdmins();
            }
        });
        this.unsubscribe.push(updSubscr)
    }

    deleteConfirm = (label: string) => DefaultMessage.deleteConfirm + label

    delete(role: IRole) {
        const updSubscr = this.administrateurRoleService.delete(role).subscribe({
            next: (data: any) => {
                this.notificationService.success("Succes", 'Le role a bien été supprimé');
                this.getRoleAdmins();
            }
        });
        this.unsubscribe.push(updSubscr)
    }



    getRoleAdmins() {
        console.log("start get roles admins");
        const getSubscr = this.administrateurRoleService.getAll().subscribe({
            next: (data: any) => {
                this.listRoles.set(data != null ? data : []);
            }
        });
        this.unsubscribe.push(getSubscr);
    }

}
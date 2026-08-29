import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, Signal, signal } from
    "@angular/core";
import { NzPopconfirmModule } from "ng-zorro-antd/popconfirm";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { ProprietesService } from "./services/propriete.service";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { IPropertyDto } from "../../shared/models/propriete.models";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FunctionUtils } from "../../shared/utils/function.utils";
import ProprieteForm from "./forms/propriete.form";


@Component({
    selector: 'app-propriete-form-page',
    standalone: true,
    imports: [ProprieteForm, NzPopconfirmModule, NzDividerModule, CommonModule, NzNotificationModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <main>
        <!-- Header -->
        <h4 class="text-2xl font-dm-sans font-bold">Formulaire d'ajout d'une propriete</h4>
        <p class="font-dm">Remplissez le formulaire, Ajouter les images pour creer une propriete sur la plateforme</p>
    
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
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg><span>Formulaire de propriété</span> 
            </p>
        </div>
    


        <section class="mt-10 bg-white shadow p-5">
            <app-propriete-form>  </app-propriete-form>
        </section>
    
    
    </main>
    `,
})
export default class ProprieteFormPage {
    // services
    private proprieteService = inject(ProprietesService);
    private notificationService = inject(NzNotificationService);
    private destroyRef = inject(DestroyRef);

    // variables

    // fetching variables
    searchTerm = signal<string>('');
   


    add(role: IPropertyDto) {
        this.proprieteService.add(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                    this.notificationService.success("Succes", 'Le client a bien été ajouté');
                  
                }  
            }
        });
    }


    update(role: IPropertyDto) {
       this.proprieteService.update(role)
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (data: any) => {
                if (!FunctionUtils.isObjectEmpty(data)) {
                this.notificationService.success("Succes", 'Le client a bien été modifié');
              
               }
            }
        });
    }


   

}
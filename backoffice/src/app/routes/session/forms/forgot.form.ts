import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzTableModule } from "ng-zorro-antd/table";
import { Subscription } from "rxjs";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { IAdministrateur, IRole } from "../../../shared/models/admin.models";
import { NzInputModule } from "ng-zorro-antd/input";

@Component({
  selector: 'app-forgot-form',
  standalone: true,
  imports: [NzDividerModule, NzInputModule, NzFormModule, NzSelectModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  
    <main class="w-[350px] font-inter">

    <!-- Title -->
     <h3 class="text-black font-semibold font-mont text-3xl mb-5">
      Administration
     </h3>
     <!-- SubTitle -->
      <p class="text-gray-400 mb-10">
        Bienvenue sur votre interface admin, veuillez saisir vos information de connexion.
      </p>
      

      <form nz-form [formGroup]="itemForm">
        <!-- Form Item : Nom de l'utilisateur -->
        <nz-form-item>
          <nz-form-label [nzSpan]="24" nzFor="label" class="font-semibold">Nom d'utilisateur</nz-form-label>
          <nz-form-control nzHasFeedback [nzSpan]="24" nzErrorTip="Le Nom est obligatoire!">
            <input class="rounded-lg py-3" type="text" nz-input formControlName="label" id="label"  placeholder="Entrez votre mail"/>
          </nz-form-control>
        </nz-form-item>
  
  
        <!-- Form Item : Nom de l'utilisateur -->
        <nz-form-item>
          <nz-form-label [nzSpan]="24" nzFor="label" class="font-semibold text-sm">Mot de passe</nz-form-label>
          <nz-form-control nzHasFeedback [nzSpan]="24" nzErrorTip="Le Nom est obligatoire!">
            <input class="rounded-lg py-3" type="text" nz-input formControlName="label" id="label" placeholder="Mot de passe"/>
          </nz-form-control>
        </nz-form-item>
      </form>

      <section class="flex justify-end">
        <p class="text-purple-400 cursor-pointer font-semibold">Mot de passe oublié</p>
      </section>

      <!-- Button  -->

      <button class="rounded-lg py-4 w-full bg-purple-600 text-white mt-10 font-semibold">
        Connexion
      </button>
    </main>

   
    `,
})
export default class LoginForm {

  // services

  private formBuilder = inject(FormBuilder);

  // variables
  private unsubscribe: Subscription[] = [];


  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    label: [null, [Validators.required]],
    description: [null, []],
    permissions: [[], [Validators.required]]
  });


  listPermission: string[] = []

  ngOnInit() {

  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  patchForm(data: any) {
    console.log("data to update form", data);
    this.itemForm.patchValue(data);
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }


  submit() {
    const values = this.itemForm.value
    console.log("Result from form :  ", values);

  }




}
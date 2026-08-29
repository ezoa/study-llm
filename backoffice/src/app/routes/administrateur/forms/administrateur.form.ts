import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzTableModule } from "ng-zorro-antd/table";
import { AdministrateurService } from "../services/administrateur.service";
import { Subscription } from "rxjs";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { IAdministrateur, IRole } from "../../../shared/models/admin.models";
import { NzInputModule } from "ng-zorro-antd/input";
import { AdministrateurRoleService } from "../services/administrateur-role.service";
import { ConfirmPasswordValidator } from "../../../shared/utils/confirm-password.validator";

@Component({
  selector: 'app-administrateur-form',
  standalone: true,
  imports: [NzDividerModule, NzInputModule, NzFormModule, NzSelectModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <form nz-form [formGroup]="itemForm">
    
        <!-- Form Item : Nom  de l'utilisateur -->
        
        <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="lastName">Nom</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le nom est obligatoire!">
            <input type="text" nz-input formControlName="lastName" id="lastName" />
          </nz-form-control>
        </nz-form-item>
    
    <!-- Form Item : Prenom  de l'utilisateur -->
    
    <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="firstName">Prenoms</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le prenom est obligatoire!">
            <input type="text" nz-input formControlName="firstName" id="firstName" />
          </nz-form-control>
        </nz-form-item>
    
    
        <!-- Form Item : Email  de l'utilisateur -->
    
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="email" nzRequired>Email</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" nzErrorTip="l'email est obligatoire !">
            <input type="text" nz-input formControlName="email" id="email"/>
          </nz-form-control>
        </nz-form-item>
    
     <!-- Form Item : Numero de telephone  de l'utilisateur -->
  
     <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="msisdn">Contact</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" >
          <input type="text" nz-input formControlName="msisdn" id="msisdn"/>
          </nz-form-control>
        </nz-form-item>
    

     <!-- Form Item : Numero de telephone  de l'utilisateur -->
  
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="password" nzRequired>Mot de passe</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14"  nzErrorTip="le mot de passe n'est pas valide !">
          <input type="password" nz-input formControlName="password" id="password"/>
          </nz-form-control>
        </nz-form-item>
    


     <!-- Form Item : Numero de telephone  de l'utilisateur -->
  
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="cpassword" nzRequired>Confirmer le mot de passe</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14"  nzErrorTip="le mot de passe n'est pas valide !">
          <input type="password" nz-input formControlName="cpassword" id="cpassword"/>
          </nz-form-control>
        </nz-form-item>
    
    
    
        <!-- Form Item : Roles de l'utilisateur -->
       <!-- <nz-form-item>
          <nz-form-label [nzSpan]="8" nzRequired nzFor="roles" nzRequired>Roles</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Au moins un role est obligatoire!">
            <nz-select nzMode="multiple"
             [compareWith]="compareFn"
            formControlName="roles" id="roles" nzPlaceHolder="Ajouter un role">
              @for (option of listRoles(); track option.id) {
              <nz-option [nzLabel]="option.label" [nzValue]="option.id!"></nz-option>
              }
            </nz-select>
          </nz-form-control>
        </nz-form-item>
     -->
    
      </form>
      <div *nzModalFooter>
        <button (click)="terminate()" class="px-3 py-1 border rounded mr-2">annuler</button>
        <button *ngIf="itemForm.invalid" class="px-3 py-1 border rounded bg-gray-200" disabled> {{ msgBtn }} </button>
        <button (click)="submit()" *ngIf="!itemForm.invalid" class="px-3 py-1 border border-indigo-300 rounded bg-green-600 text-white transition duration-1000 ease-in-out">{{ msgBtn }}</button>
      </div>
    </main>
    `,
})
export default class AdminForm {

  // services
  private administrateurRoleService = inject(AdministrateurRoleService);
  private myModal = inject(NzModalRef<AdminForm>);
  private formBuilder = inject(FormBuilder);

  // variables
  private unsubscribe: Subscription[] = [];
  msgBtn: string = "Ajouter";
  data: any;
  listRoles: any = signal<IRole[]>([]);


  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    lastName: [null, [Validators.required]],
    firstName: [null, [Validators.required]],
    email: [null, [Validators.email]],
    msisdn: [null, []],
    password: [null, Validators.compose([
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(100),
    ]),],
    cpassword: [null, Validators.compose([
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(100),
    ]),],
    roles: [[], []]
  }, {
    validator: ConfirmPasswordValidator.MatchPassword,
  });


  ngOnInit() {
    //this.getRoles()
    this.patchForm(this.data)
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  patchForm(data: any) {
    console.log("Start form with data :: ", data);
    if (data != null) {
      let updatedValues = Object.assign({}, data)
      console.log("data to update form", updatedValues);
      this.itemForm.controls['cpassword'].disable();
      this.itemForm.controls['email'].disable();
      this.itemForm.controls['password'].disable();
      //updatedValues.roles = data.roles.map((role: IRole) => role.id)
      this.itemForm.patchValue(updatedValues);
    }
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }

  compareFn(l1: string, l2: string) {
    return l1 === l2;
  }


  submit() {
    let result: IAdministrateur = this.itemForm.value;
    this.terminate(result)

  }



  terminate(data?: any) {
    console.log(data && Object.values(data).length > 0 ? "Retour des données" : "Retour sans données", data);
    this.myModal.close(data)
  }

  // ------------ 

  getRoles() {
    console.log("start get roles");
    const getSubscr = this.administrateurRoleService.getAll().subscribe({
      next: (data: any) => {
        this.listRoles.set(data != null ? data : []);
      }
    });
    this.unsubscribe.push(getSubscr);
  }



}
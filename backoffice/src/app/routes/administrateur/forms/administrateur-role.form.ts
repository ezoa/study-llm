import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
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

@Component({
  selector: 'app-role-form',
  standalone: true,
  imports: [NzDividerModule, NzInputModule, NzFormModule, NzSelectModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <form nz-form [formGroup]="itemForm">
    
        <!-- Form Item : Nom du role -->
        <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="label">Label</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le label est obligatoire!">
            <input type="text" nz-input formControlName="label" id="label" />
          </nz-form-control>
        </nz-form-item>
    
    
        <!-- Form Item : Description du role -->
    
    
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="description" nzRequired>Description</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" nzErrorTip="une description s'il vous plait!">
            <textarea [rows]="4" nz-input formControlName="description"></textarea>
          </nz-form-control>
        </nz-form-item>
    
    
    
        <!-- Form Item : PreNom de l'utilisateur -->
        <!--<nz-form-item>
          <nz-form-label [nzSpan]="8" nzRequired nzFor="permissions">Permissions</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Au moins une permission est obligatoire!">
            <nz-select nzMode="tags" formControlName="permissions" id="permissions" nzPlaceHolder="Ajouter une permission">
              @for (option of listPermissions; track option) {
              <nz-option [nzLabel]="option" [nzValue]="option"></nz-option>
              }
            </nz-select>
          </nz-form-control>
        </nz-form-item> -->
    
    
      </form>
      <div *nzModalFooter>
        <button (click)="terminate()" class="px-3 py-1 border rounded mr-2">annuler</button>
        <button *ngIf="itemForm.invalid" class="px-3 py-1 border rounded bg-gray-200" disabled> {{ msgBtn }} </button>
        <button (click)="submit()" *ngIf="!itemForm.invalid" class="px-3 py-1 border border-indigo-300 rounded bg-green-600 text-white transition duration-1000 ease-in-out">{{ msgBtn }}</button>
      </div>
    </main>
    `,
})
export default class AdminRoleForm {

  // services
  private administrateurRoleService = inject(AdministrateurRoleService);
  private myModal = inject(NzModalRef<AdminRoleForm>);
  private formBuilder = inject(FormBuilder);

  // variables
  private unsubscribe: Subscription[] = [];
  msgBtn: string = "Ajouter";
  data: any;
  listPermissions = [
    "/CREATE_USER",
    "/MANAGE_USER",
  ]

  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    label: [null, [Validators.required]],
    description: [null, []],
    permissions: [[], [Validators.required]]
  });

  ngOnInit() {
    this.patchForm(this.data)
  }


  patchForm(data: any) {
    console.log("Start form with data :: ", data);

    if (data != null) {
      console.log(data);
      console.log("data to update form", data);
      this.itemForm.patchValue(data);
    }
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }

  submit() {
    let result: IRole = this.itemForm.value;
    this.terminate(result)

  }

  terminate(data?: any) {
    console.log(data && Object.values(data).length > 0 ? "Retour des données" : "Retour sans données", data);
    this.myModal.close(data)
  }




}
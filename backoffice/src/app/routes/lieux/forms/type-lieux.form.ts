import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { NzInputModule } from "ng-zorro-antd/input";
import { NzInputNumberModule } from "ng-zorro-antd/input-number";
import { ILocationTypeDto } from "../../../shared/models/lieux.model";

@Component({
  selector: 'app-type-lieux-form',
  standalone: true,
  imports: [NzDividerModule, NzInputNumberModule, NzInputModule, NzFormModule, NzSelectModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <form nz-form [formGroup]="itemForm">
    
        <!-- Form Item : Nom  de l'utilisateur -->
        
        <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="title">Libellé</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le nom est obligatoire!">
            <input type="text" nz-input formControlName="title" id="title" />
          </nz-form-control>
        </nz-form-item>
    
    <!-- Form Item : Prenom  de l'utilisateur -->
    
    <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="code">Code</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le code est obligatoire!">
          <nz-input-number formControlName="code" id="code" [nzMin]="1" [nzMax]="10" [nzStep]="1"></nz-input-number>  
          </nz-form-control>
        </nz-form-item>
    
    
        <!-- Form Item : Email  de l'utilisateur -->
    
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="description">Description</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" >
            <textarea  [rows]="4"  nz-input formControlName="description" id="description"></textarea>
          </nz-form-control>
        </nz-form-item>
    
      </form>
      <div *nzModalFooter>
        <button (click)="terminate()" class="px-3 py-1 border rounded mr-2">annuler</button>
        <button *ngIf="itemForm.invalid" class="px-3 py-1 border rounded bg-gray-200" disabled> {{ msgBtn }} </button>
        <button (click)="submit()" *ngIf="!itemForm.invalid" class="px-3 py-1 border border-indigo-300 rounded bg-green-600 text-white transition duration-1000 ease-in-out">{{ msgBtn }}</button>
      </div>
    </main>
    `,
})
export default class TypeLieuxForm {

  // services
  private myModal = inject(NzModalRef<TypeLieuxForm>);
  private formBuilder = inject(FormBuilder);

  // variables
  msgBtn: string = "Ajouter";
  data: any;
  

  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    title: [null, [Validators.required]],
    code: [null, [Validators.required]],
    description: [null, []],
   });


  ngOnInit() {
    //this.getRoles()
    this.patchForm(this.data)
  }


  patchForm(data: any) {
    console.log("Start form with data :: ", data);
    if (data != null) {
      let updatedValues = Object.assign({}, data)
      console.log("data to update form", updatedValues);
      this.itemForm.patchValue(updatedValues);
    }
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }



  submit() {
    let result: ILocationTypeDto = this.itemForm.value;
    this.terminate(result)

  }



  terminate(data?: any) {
    console.log(data && Object.values(data).length > 0 ? "Retour des données" : "Retour sans données", data);
    this.myModal.close(data)
  }

  // ------------ 

  

}
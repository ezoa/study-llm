import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzInputModule } from "ng-zorro-antd/input";
import { differenceInCalendarDays } from "date-fns";
import { NzDatePickerModule } from "ng-zorro-antd/date-picker";
import { IAgence } from "../../../shared/models/client.models";

@Component({
  selector: 'app-agence-form',
  standalone: true,
  imports: [NzDividerModule, NzDatePickerModule,  NzInputModule, NzFormModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <form nz-form [formGroup]="itemForm">
    
        <!-- Form Item : Nom  de l'agence -->
        
        <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="title">Nom de l'agence</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le nom est obligatoire!">
            <input type="text" nz-input formControlName="title" id="title" />
          </nz-form-control>
        </nz-form-item>
    
    <!-- Form Item : Prenom  de l'agence -->
    
    <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="contact">Contact</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le contact est obligatoire!">
            <input type="text" nz-input formControlName="contact" id="contact" />
          </nz-form-control>
        </nz-form-item>
    
    
        <!-- Form Item : Email  de l'agence -->
    
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="email" nzRequired>Email</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" nzErrorTip="l'email est obligatoire !">
            <input type="text" nz-input formControlName="email" id="email"/>
          </nz-form-control>
        </nz-form-item>
    
     <!-- Form Item : Description de l'agence -->
  
     <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="description">Description</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" >
          <textarea
                    formControlName="description"
                    nz-input
                    rows="4"
                    placeholder="Description de l'agence"
                  ></textarea>
          </nz-form-control>
        </nz-form-item>
    

        
        <!-- Form Item : Date d'etablissement  de l'agence -->
    
        <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="establismentDate" nzRequired>Date d'etablissement</nz-form-label>
          <nz-form-control [nzMd]="14" [nzSpan]="14" nzErrorTip="la date de creation est obligatoire !">
            <nz-date-picker
                  formControlName="establismentDate"
                  nzFormat="dd-MM-yyyy"
                  class="w-full"
                  [nzDisabledDate]="disabledDate"
            ></nz-date-picker>
                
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
export default class AgenceForm {

  // services
  private myModal = inject(NzModalRef<AgenceForm>);
  private formBuilder = inject(FormBuilder);

  // variables
  msgBtn: string = "Ajouter";
  data: any;


  // form definition
  
  itemForm: FormGroup = this.formBuilder.group({
    id: [null],
    title: [null, [Validators.required]],
    contact : [null, [Validators.required]],
    email: [null, [Validators.email]],
    description: [null, []],
    isActive: [true],
    establismentDate: [null, [Validators.required]]
  });


  ngOnInit() {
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

  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;


  submit() {
    let result: IAgence = this.itemForm.value;
    this.terminate(result)

  }



  terminate(data?: any) {
    console.log(data && Object.values(data).length > 0 ? "Retour des données" : "Retour sans données", data);
    this.myModal.close(data)
  }

  // ------------ 

  

}
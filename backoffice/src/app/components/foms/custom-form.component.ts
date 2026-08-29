import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, Input } from "@angular/core";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzInputModule } from "ng-zorro-antd/input";

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [NzInputModule, NzFormModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main >
    <form nz-form [formGroup]="itemForm">

    <nz-form-item>
    <nz-form-label [nzSpan]="6" nzRequired nzFor="libelle">{{ cols[0] }}</nz-form-label>
    <nz-form-control nzHasFeedback [nzMd]="16" [nzSpan]="14" nzErrorTip="Le libelle du service est obligatoire">
      <input type="text" nz-input formControlName="label" id="libelle" />
    </nz-form-control>
  </nz-form-item>


  <!-- Form item -->
  <nz-form-item>
    <nz-form-label [nzSm]="6" [nzMd]="6" [nzXs]="24" nzFor="commentaire">{{ cols[1] }}</nz-form-label>
    <nz-form-control [nzSm]="14" [nzMd]="16" [nzXs]="24" nzErrorTip="une description s'il vous plait!">
      <textarea [rows]="textarearows" nz-input formControlName="description"></textarea>
    </nz-form-control>
  </nz-form-item>



        </form>
        <div *nzModalFooter>
            <button class="px-3 py-1 border rounded mr-2">annuler</button>
            <button *ngIf="itemForm.invalid" class="px-3 py-1 border rounded bg-gray-200" disabled> {{ msgBtn }} </button>
        <button (click)="submit()" *ngIf="!itemForm.invalid" class="px-3 py-1 border border-indigo-300 rounded bg-green-600 text-white transition duration-1000 ease-in-out">{{ msgBtn }}</button>
        </div>  
    </main>
    `,
})
export default class CustomDefaultForm {

  // services
  private myModal = inject(NzModalRef<CustomDefaultForm>);
  private formBuilder = inject(FormBuilder);


  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: ['', []],
    label: [ '', [Validators.required]],
    description: [ '', []],
  });


  // input
  @Input({ required: false }) textarearows = 3;
  msgBtn: string = "valider";
  // variable 
  data: any;
  cols: string[] = ['Libelle', 'Description'];


  ngOnInit() {
    if (this.data) {
      this.patchForm(this.data);
    }
  }

  patchForm(data: any) {
    console.log("data to update form", data);
    this.itemForm.patchValue(data);
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }


  submit() {
    const result = this.itemForm.value;
    console.log(" --- Submit called ! --- ", result);
    this.myModal.close(result);
  }




}
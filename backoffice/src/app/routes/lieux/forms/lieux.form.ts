import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, signal } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzModalModule, NzModalRef } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { NzInputModule } from "ng-zorro-antd/input";
import { NzInputNumberModule } from "ng-zorro-antd/input-number";
import { ILocationDto, ILocationTypeDto } from "../../../shared/models/lieux.model";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TypeLieuxService } from "../services/type-lieux.service";
import { LieuxService } from "../services/lieux.service";
import { BehaviorSubject, debounceTime, switchMap } from "rxjs";
import { NzNotificationService } from "ng-zorro-antd/notification";

@Component({
  selector: 'app-lieux-form',
  standalone: true,
  imports: [NzDividerModule, NzInputNumberModule, NzInputModule, NzFormModule, NzSelectModule, CommonModule, NzModalModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <form nz-form [formGroup]="itemForm">
    

      
    <!-- Form Item : Parent -->
    
    <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="parent">Parent</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" >
          <nz-select formControlName="parent" id="parent"
          nzShowSearch
          nzServerSearch
          (nzOnSearch)="onLieuxSearch($event)"
          >
            @if (!loadingLocations) {
              @for (item of listLieu(); track $index) {
              <nz-option nzCustomContent [nzValue]="item" [nzLabel]="item.title">
                <div class="flex flex-col gap-1">
                  @if (item.parent) {
                    <p class="flex flex-row items-center gap-1">
                      <span>{{ item.parent?.title }}</span> 
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="12" stroke-dashoffset="12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12l-7 -7M16 12l-7 7"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="12;0"/></path></svg>
                      <span class="font-semibold">{{ item.title }}</span>
                    </p>
                  } @else {
                    <span>{{ item.title }}</span>
                  }
                  <span>Type : {{ item.type?.title }}</span>
                </div>
              </nz-option> 
            }
            } @else {
              <nz-option nzLabel="Chargement des lieux..." nzDisabled></nz-option>
            }
          </nz-select>    
        </nz-form-control>
        </nz-form-item>
    
        
      
    <!-- Form Item : Type de lieux -->
    
    <nz-form-item>
          <nz-form-label [nzSpan]="8" nzFor="type">Type de lieux</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" >
          <nz-select formControlName="type" id="type" [compareWith]="comparetypeLieux">
            @for (item of listTypeLieux(); track $index) {
              <nz-option [nzValue]="item" [nzLabel]="item.title"></nz-option>
            }
          </nz-select>  
          </nz-form-control>
        </nz-form-item>
    

        <!-- Form Item : Nom  de l'utilisateur -->
        
        <nz-form-item>
          <nz-form-label nzRequired [nzSpan]="8" nzFor="title">Libellé</nz-form-label>
          <nz-form-control nzHasFeedback [nzMd]="14" [nzSpan]="14" nzErrorTip="Le nom est obligatoire!">
            <input type="text" nz-input formControlName="title" id="title" />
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
export default class LieuxForm {

  // services
  private notificationService = inject(NzNotificationService);
  private myModal = inject(NzModalRef<LieuxForm>);
  private formBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);  
  private cdr = inject(ChangeDetectorRef);

  private lieuxService = inject(LieuxService);
  private typeLieuxService = inject(TypeLieuxService);

  // variables
  searchLieuxChange = new BehaviorSubject('');
  msgBtn: string = "Ajouter";
  data: any;
  listTypeLieux: any = signal<ILocationTypeDto[]>([]);
  listLieu: any = signal<ILocationDto[]>([]);
  loadingLocations: boolean = false;

  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    title: [null, [Validators.required]],
    type: [null, [Validators.required]],
    description: [null, []],
    parent: [null, []],
   });


  ngOnInit() {
    this.getTypeLieux()
    this.listenToAutoCompleteLieuxSearch()
    this.patchForm(this.data)
  }

  patchForm(data: any) {
    console.log("Start form with data :: ", data);
    if (data != null) {
      let updatedValues = Object.assign({}, data)
      console.log("data to update form", updatedValues);
      if (data.parent) {
        this.loadingLocations = false
        this.listLieu.set([data.parent]);
      }
      this.itemForm.patchValue(updatedValues);
    }
  }

  f(control: string) {
    return this.itemForm.controls[control];
  }


  comparetypeLieux(o1: any, o2: any) {
    return o1?.id === o2?.id;
  } 


  submit() {
    let result: ILocationDto = this.itemForm.value;
    if (result.parent?.type?.code && result.type?.code) {
      console.log(result.parent.type.code, result.type.code);
      if (result.type.code < result.parent.type.code) {
        this.notificationService.warning("Attention", 'Le type de lieu ne peut pas être supérieur dans la hiérarchie au type parent');
        return;
      }
    }
    this.terminate(result)

  }



  terminate(data?: any) {
    console.log(data && Object.values(data).length > 0 ? "Retour des données" : "Retour sans données", data);
    this.myModal.close(data)
  }

  // ------------ 

  
  getTypeLieux() {
    console.log("start get type lieux");
    this.typeLieuxService.getAll()
    .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (data: any) => {
            this.listTypeLieux.set(data != null ? data : []);
            console.log(this.listTypeLieux());
        }
    });
}



onLieuxSearch(value: string) {
  this.loadingLocations = true;
  this.searchLieuxChange.next(value)
}

listenToAutoCompleteLieuxSearch = () => {
  this.searchLieuxChange.pipe(
    takeUntilDestroyed(this.destroyRef),
    debounceTime(500),
    switchMap(name => this.lieuxService.search(name))
  ).subscribe((data: any) => {
    this.listLieu.set(data != null ? data : []);
    console.log(this.listLieu());
    this.loadingLocations = false;
    this.cdr.detectChanges()
  })
}



}
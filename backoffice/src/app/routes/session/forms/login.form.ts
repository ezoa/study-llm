import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, DestroyRef, inject, TemplateRef, ViewChild } from "@angular/core";
import { NzDividerModule } from "ng-zorro-antd/divider";
import { NzTableModule } from "ng-zorro-antd/table";
import { Subscription } from "rxjs";
import { NzNotificationModule, NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalModule, NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzSelectModule } from "ng-zorro-antd/select";
import { IAdministrateur, IRole } from "../../../shared/models/admin.models";
import { NzInputModule } from "ng-zorro-antd/input";
import { AuthService } from "../service/auth.service";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ITokenResponseDto } from "../../../shared/models/token-response.models";
import { Router } from "@angular/router";

@Component({
  selector: 'app-login-form',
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
          <nz-form-label [nzSpan]="24" nzFor="email" class="font-semibold">Nom d'utilisateur</nz-form-label>
          <nz-form-control nzHasFeedback [nzSpan]="24" nzErrorTip="Le login est obligatoire!">
            <input class="rounded-lg py-3" type="text" nz-input formControlName="email" id="email"  placeholder="Entrez votre mail"/>
          </nz-form-control>
        </nz-form-item>
  
  
        <!-- Form Item : Nom de l'utilisateur -->
        <nz-form-item>
          <nz-form-label [nzSpan]="24" nzFor="label" class="font-semibold text-sm">Mot de passe</nz-form-label>
          <nz-form-control nzHasFeedback [nzSpan]="24" nzErrorTip="Le Nom est obligatoire!">
            <input class="rounded-lg py-3" type="password" nz-input formControlName="password" id="password" placeholder="Mot de passe"/>
          </nz-form-control>
        </nz-form-item>
      </form>

      <section class="flex justify-end">
        <p class="text-[var(--tertiary-color)] cursor-pointer">Mot de passe oublié</p>
      </section>

      <!-- Button  -->

      <button (click)="submit()" class="rounded-lg py-4 w-full bg-[var(--primary-color)] text-white mt-10 font-semibold">
        Connexion
      </button>
    </main>

    <ng-template #loadingTemplate>
        <div class="flex flex-row items-center gap-5">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="15" stroke-dashoffset="15" stroke-linecap="round" stroke-width="2" d="M12 3C16.9706 3 21 7.02944 21 12"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="15;0"/><animateTransform attributeName="transform" dur="1.5s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>
          Chargement ...
        </div>
    </ng-template>
   
    `,
})
export default class LoginForm {
  @ViewChild('loadingTemplate', { static: false }) loadingTemplate!: TemplateRef<void>;

  // services

  private formBuilder = inject(FormBuilder);
  private notificationService = inject(NzNotificationService);
  private modal = inject(NzModalService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private authService = inject(AuthService);

  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    email: [null, [Validators.required]],
    password: [null, [Validators.required, Validators.minLength(5)]],

  });



  f(control: string) {
    return this.itemForm.controls[control];
  }


  submit() {
    this.modal.create({
      nzWidth: 300,
      nzClosable: false,
      nzFooter: null,
      nzCentered: true,
      nzContent: this.loadingTemplate
    });
    const values = this.itemForm.value
    console.log("Result from form :  ", values);
    this.authService.login(values)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data: ITokenResponseDto) => {
          console.log("Login success : ", data);
          if (Object.values(data).length > 0) {
            localStorage.setItem("user_token", JSON.stringify(data));
            this.modal.closeAll();
            // router navigate
            this.router.navigate(['/dashboard/home']);
          } 
        },
        error: (err) => {
          console.log("Login error : ", err);
          this.modal.closeAll();
        }
      })


  }



}
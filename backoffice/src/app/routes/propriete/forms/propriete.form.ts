import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzUploadFile, NzUploadModule } from 'ng-zorro-antd/upload';
import { BehaviorSubject, debounceTime, Observable, Observer, Subscription, switchMap } from 'rxjs';
import { NzModalModule } from 'ng-zorro-antd/modal';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { IAdministrateur, IRole } from '../../../shared/models/admin.models';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { TabViewModule } from 'primeng/tabview';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { TypeProprieteService } from '../services/type-propriete.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IPropertyAmnetyDto, IPropertyDto, IPropertyType } from '../../../shared/models/propriete.models';
import { TYPE_AFFICHAGE } from '../../../shared/enums/type-affichage.enum';
import { TYPE_DISPONIBILITE } from '../../../shared/enums/type-disponibilite.enum';
import { TYPE_BIEN } from '../../../shared/enums/type-bien.enum';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import * as L from 'leaflet';
import { differenceInCalendarDays, getYear } from 'date-fns';
import { ProprietesService } from '../services/propriete.service';
import { FunctionUtils } from '../../../shared/utils/function.utils';
import { Router } from '@angular/router';
import { ILocation } from '../../../shared/models/lieux.model';
import { LieuxService } from '../../../shared/services/lieux.service';
import { CommoditesService } from '../services/commodite.service';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';


@Component({
  selector: 'app-propriete-form',
  standalone: true,
  imports: [
    NzUploadModule,
    NzDatePickerModule,
    TabViewModule,
    NzInputNumberModule,
    NzDividerModule,
    NzInputModule,
    NzFormModule,
    NzCheckboxModule,
    NzSelectModule,
    CommonModule,
    NzModalModule,
    ReactiveFormsModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      #map {
        width: 100%;
        height: 400px;
      }
    `,
  ],
  template: `
    <main>
      <form nz-form nzLayout="vertical" [formGroup]="itemForm">
        <p-tabView [(activeIndex)]="activeIndex">
          <p-tabPanel header="1. Description" [disabled]="activeIndex != 0">
            <section class="px-10 mt-5 grid grid-cols-3 gap-5">
              <nz-form-item class="col-span-3">
                <nz-form-label nzRequired nzFor="title">Libellé</nz-form-label>
                <nz-form-control
                  nzHasFeedback
                  nzErrorTip="Le titre est obligatoire!"
                >
                  <input
                    type="text"
                    nz-input
                    formControlName="title"
                    id="title"
                  />
                </nz-form-control>
              </nz-form-item>

              <nz-form-item class="col-span-3">
                <nz-form-label nzRequired nzFor="description"
                  >description</nz-form-label
                >
                <nz-form-control
                  nzHasFeedback
                  nzErrorTip="La description est obligatoire!"
                >
                  <textarea
                    formControlName="description"
                    nz-input
                    rows="4"
                    placeholder="write any thing"
                  ></textarea>
                </nz-form-control>
              </nz-form-item>

              <nz-form-item>
                <nz-form-label nzFor="propertyType" nzRequired
                  >Type de propriete</nz-form-label
                >
                <nz-form-control
                  nzErrorTip="le type de propriete est obligatoire !"
                >
                  <nz-select formControlName="propertyType" id="propertyType">
                    @for (item of listTypePropriete(); track $index) {
                    <nz-option
                      [nzValue]="item"
                      [nzLabel]="item.title"
                    ></nz-option>
                    }
                  </nz-select>
                </nz-form-control>
              </nz-form-item>

              <nz-form-item>
                <nz-form-label nzRequired nzFor="listingType"
                  >Type de d'affichage</nz-form-label
                >
                <nz-form-control
                  nzHasFeedback
                  nzErrorTip="Le type d'affichage est obligatoire!"
                >
                  <nz-select formControlName="listingType" id="listingType">
                    @for (item of listTypeAffichage; track $index) {
                    <nz-option
                      [nzValue]="item.value"
                      [nzLabel]="item.text"
                    ></nz-option>
                    }
                  </nz-select>
                </nz-form-control>
              </nz-form-item>

              <nz-form-item>
                <nz-form-label nzFor="status" nzRequired>Statut</nz-form-label>
                <nz-form-control
                  nzErrorTip="le statut de la propriete est obligatoire !"
                >
                  <nz-select formControlName="status" id="status">
                    @for (item of listTypeDisponibilite; track $index) {
                    <nz-option
                      [nzValue]="item.value"
                      [nzLabel]="item.text"
                    ></nz-option>
                    }
                  </nz-select>
                </nz-form-control>
              </nz-form-item>

              <nz-form-item>
                <nz-form-label nzRequired nzFor="price">Prix</nz-form-label>
                <nz-form-control
                  nzHasFeedback
                  nzErrorTip="Le prix est obligatoire!"
                >
                  <nz-input-number
                    [nzMin]="100"
                    [nzFormatter]="formatterFrancCfa"
                    [nzParser]="parserFrancCfa"
                    class="w-full"
                    formControlName="price"
                    id="price"
                  ></nz-input-number>
                </nz-form-control>
              </nz-form-item>

              <nz-form-item>
                <nz-form-label nzFor="rentalPrice"
                  >Prix de location</nz-form-label
                >
                <nz-form-control
                  nzErrorTip="le type de propriete est obligatoire !"
                >
                  <nz-input-number
                    [nzMin]="100"
                    [nzFormatter]="formatterFrancCfa"
                    [nzParser]="parserFrancCfa"
                    class="w-full"
                    formControlName="rentalPrice"
                    id="rentalPrice"
                  ></nz-input-number>
                </nz-form-control>
              </nz-form-item>
            </section>
          </p-tabPanel>
          <p-tabPanel header="2. Adresse" [disabled]="activeIndex != 1">
            <section class="px-10 mt-5">
              

              <nz-form-item>
                <nz-form-label nzFor="city" nzRequired>Ville ou adresse</nz-form-label>
                <nz-form-control nzErrorTip="Veuillez entrer la ville !">
                  <nz-select
                    formControlName="city"
                    id="city"
                    nzShowSearch
                    (ngModelChange) = "onCitySelected($event)"
                    nzServerSearch
                    (nzOnSearch)="onLieuxSearch($event)"
                  >
                    @if (!loadingLocations) { @for (item of listLieu(); track
                    $index) {
                    <nz-option
                      [nzValue]="item"
                      [nzLabel]="item.display_name"
                    >
                    </nz-option>
                    } } @else {
                    <nz-option
                      nzLabel="Chargement des lieux..."
                      nzDisabled
                    ></nz-option>
                    }
                  </nz-select>
                </nz-form-control>
              </nz-form-item>

              <div id="map" class="mb-4" style="height: 400px;"></div>


              <nz-form-item>
                <nz-form-label nzFor="addressDetail"
                  >Description</nz-form-label
                >
                <nz-form-control>
                <textarea
                    formControlName="addressDetail"
                    nz-input
                    rows="3"
                    placeholder="Description de la zone"
                  ></textarea>
                </nz-form-control>
              </nz-form-item>
            </section>
          </p-tabPanel>
          <p-tabPanel header="3. Detail" [disabled]="activeIndex != 2">
          <section class="px-10 mt-5 grid grid-cols-3 gap-5">
              <nz-form-item>
                <nz-form-label nzFor="furnishingStatus" 
                  >type de bien</nz-form-label
                >
                <nz-form-control
                  nzErrorTip="le type de propriete est obligatoire !"
                >
                  <nz-select
                    formControlName="furnishingStatus"
                    id="furnishingStatus"
                  >
                    @for (item of listTypeBien; track $index) {
                    <nz-option
                      [nzValue]="item.value"
                      [nzLabel]="item.text"
                    ></nz-option>
                    }
                  </nz-select>
                </nz-form-control>
              </nz-form-item>

                <nz-form-item>
                  <nz-form-label  nzFor="bedrooms"
                    >Nombre de chambre</nz-form-label
                  >
                  <nz-form-control
                    nzHasFeedback
                    nzErrorTip="Le titre est obligatoire!"
                  >
                  <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="bedrooms"
                    id="bedrooms"
                  ></nz-input-number>
                  </nz-form-control>
                </nz-form-item>

                <nz-form-item>
                  <nz-form-label nzFor="bathrooms" 
                    >Nombre de salle de bain</nz-form-label
                  >
                  <nz-form-control
                    nzErrorTip="le type de propriete est obligatoire !"
                  >
                  <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="bathrooms"
                    id="bathrooms"
                  ></nz-input-number>
                
                  </nz-form-control>
                </nz-form-item>


                <nz-form-item>
                  <nz-form-label nzFor="floors" 
                    >Nombre d'étage</nz-form-label
                  >
                  <nz-form-control>
                 

                    <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="floors"
                    id="floors"
                  ></nz-input-number>
                
                  </nz-form-control>
                </nz-form-item>

                <nz-form-item>
                  <nz-form-label nzFor="halfBaths"
                    >Nombre de toilettes</nz-form-label
                  >
                  <nz-form-control
                    nzHasFeedback
                    nzErrorTip="Le titre est obligatoire!"
                  >
                  
                  <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="halfBaths"
                    id="halfBaths"
                  ></nz-input-number> 
                 
                  </nz-form-control>
                </nz-form-item>

              
                <nz-form-item>
                  <nz-form-label nzFor="squareFootage" 
                    >Surface</nz-form-label
                  >
                  <nz-form-control
                    nzErrorTip="le type de propriete est obligatoire !"
                  >
                  
                  <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="squareFootage"
                     [nzFormatter]="formatterSquareFoot"
                    [nzParser]="parserSquareFoot"
                    id="squareFootage"
                  ></nz-input-number> 
                 
               
                  </nz-form-control>
                </nz-form-item>

                <nz-form-item>
                  <nz-form-label nzFor="yearBuilt" nzRequired
                    >Annee de contruction</nz-form-label
                  >
                  <nz-form-control>
                  
                  <nz-input-number
                    [nzMin]="0"
                    [nzMax]="disabledYear()"
                    class="w-full"
                    formControlName="yearBuilt"
                    id="yearBuilt"
                  ></nz-input-number> 
             
                
                 
                  </nz-form-control>
                </nz-form-item>

                <nz-form-item>
                  <nz-form-label nzFor="parkingSpaces" nzRequired
                    >Nombre de parking</nz-form-label
                  >
                  <nz-form-control
                    nzErrorTip="le type de propriete est obligatoire !"
                  >
                  <nz-input-number
                    [nzMin]="0"
                    class="w-full"
                    formControlName="parkingSpaces"
                    id="parkingSpaces"
                  ></nz-input-number>
                
                  </nz-form-control>
                </nz-form-item>
              
            </section>
          </p-tabPanel>
          <p-tabPanel header="4. Images" [disabled]="activeIndex != 3">
            <section class="px-10 mt-5">

            
      <nz-upload nzListType="picture-card" [(nzFileList)]="fileList" [nzShowButton]="fileList.length < 20"
        [nzPreview]="handlePreview" [nzBeforeUpload]="handleUpload" nzAccept="image/png, image/gif, image/jpeg">
        <div>
          <i nz-icon nzType="plus"></i>
          <div style="margin-top: 8px">Ajouter</div>
        </div>
      </nz-upload>
      <nz-modal [nzVisible]="previewVisible" [nzContent]="modalContent" [nzFooter]="null"
        (nzOnCancel)="previewVisible = false">
        <ng-template #modalContent>
          <img [src]="previewImage" [ngStyle]="{ width: '100%' }" />
        </ng-template>
      </nz-modal>


             
            </section>
          </p-tabPanel>
          <p-tabPanel header="5. Commodités" [disabled]="activeIndex != 4">
            <section class="px-10 mt-5 grid grid-cols-3 gap-5">

            <p class="font-semibold text-sm">Selectionner les commodités de la proprieté</p>

            <nz-checkbox-group formControlName="amneties" ></nz-checkbox-group>
            </section>
          </p-tabPanel>
        </p-tabView>
      </form>
      <div class="mt-10">
        <button (click)="terminate()" class="px-3 py-1 border rounded mr-2">
          annuler
        </button>
       
        <button
          (click)="submitPage()"
          class="px-3 py-1 border border-indigo-300 rounded bg-green-600 text-white transition duration-1000 ease-in-out"
        >
          {{ msgBtn }}
        </button>
      </div>
    </main>
  `,
})
export default class ProprieteForm implements OnInit, AfterViewInit {
  // services
  private proprieteService = inject(ProprietesService);
  private typeproprieteService = inject(TypeProprieteService);
  private commoditeService = inject(CommoditesService);
  private lieuxService = inject(LieuxService);
  private notificationService = inject(NzNotificationService);
  private formBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private cdr = inject(ChangeDetectorRef);

  private router = inject(Router);
  // Map
  private map: L.Map | undefined;
  listMarkers: L.Marker[] = [];
  listBounds: L.Rectangle[] = [];

  // Images
  fileSrc: string | null = null;
  fileList: NzUploadFile[] = [];
  fileListSet: Set<NzUploadFile> = new Set();
  previewImage: string | undefined = '';
  previewVisible = false;


  // variables
  listTypePropriete: any = signal<IPropertyType[]>([]);
  listTypeBien = TYPE_BIEN;
  listTypeAffichage = Object.values(TYPE_AFFICHAGE);
  listTypeDisponibilite = TYPE_DISPONIBILITE;

  searchLieuxChange = new BehaviorSubject('');
  listLieu: any = signal<ILocation[]>([]);
  loadingLocations: boolean = false;

  msgBtn: string = 'Suivant';
  data: any;

  // Control tab pane
  activeIndex = 0;

  // form definition
  itemForm: FormGroup = this.formBuilder.group({
    id: [null, []],
    title: [null, [Validators.required]],
    description: [null, [Validators.required]],

    propertyType: [null, [Validators.required]],
    listingType: [null, [Validators.required]],
    status: [null, [Validators.required]],

    price: [null, [Validators.required, Validators.min(100)]],
    rentalPrice: [null, []],

    squareFootage: [null, []],
    bedrooms: [null, []],
    bathrooms: [null, []],
    halfBaths: [null, []],

    yearBuilt: [null, []],

    floors: [null, []],
    parkingSpaces: [null, []],
    furnishingStatus: [null, []],

    amneties: [[], []],


    addressDetail : [null],
    address: [null, [Validators.required]],
    city: [null, [Validators.required]], // pas besoin d'envoyer au backend
    location: [null, [Validators.required]],

    contents: [null, []],
  });

  ngOnInit() {
    this.listenToAutoCompleteLieuxSearch();
    this.getTypeProprietes();
    this.getCommodites();
    this.patchForm(this.data);
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    // Create map instance
    this.map = L.map('map').setView([51.505, -0.09], 13);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.map);

    this.map.addEventListener('click', (event) => {
      const { lat, lng } = event.latlng;
      this.addMarker(L.marker([lat, lng]));
      this.fetchPositionInfos(lat, lng)
      this.setValueForm("location", {
        coordinates: [lat, lng]
      })
    });
  }

  private addMarker(marker: L.Marker) {
    this.listMarkers.forEach((item) => item.remove());
    marker.addTo(this.map!);
    this.listMarkers = [marker];
  }


  disabledYear = (): number =>
  getYear( new Date()) ;


  patchForm(data: any) {
    console.log('Start form with data :: ', data);
    if (data != null) {
      let updatedValues = Object.assign({}, data);
      console.log('data to update form', updatedValues);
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

  //  ---- FORMATTERs

  formatterFrancCfa = (value: number): string =>
    `${value == undefined ? 0 : value} FCFA`;
  parserFrancCfa = (value: string): string => value.replace(' FCFA', '');

  formatterSquareFoot = (value: number): string =>
    `${value == undefined ? 0 : value} m²`;
  parserSquareFoot = (value: string): string => value.replace(' m²', '');

  submitPage() {
    if (this.activeIndex == 0) {
      if (!this.validateDescriptionSection()) return;
    }
    if (this.activeIndex == 1) {
      if (!this.validateAdresseSection()) return;
    }

    if (this.activeIndex == 2) {
      if (!this.validateDetailSection()) return;
      
    }

    if (this.activeIndex == 3) {
      if (this.fileList.length < 1) {
        this.notificationService.warning(
          'Attention',
          'Veuillez ajouter au moins une image !'
        );
        return;
      } 
      console.log("final items ==>", this.fileList);
      this.setValueForm("contents", this.fileList.map(item => item.url))
      this.msgBtn = "Envoyer"
    }

    if (this.activeIndex == 4) {
      this.submit();
    } else {
      this.activeIndex = this.activeIndex + 1;
    }
    
    
  }


  validateDetailSection(): boolean {
    return true;
  }

  validateDescriptionSection(): boolean {
    const fields = [
      'title',
      'description',
      'propertyType',
      'listingType',
      'status',
    ];
    const isValid = this.fieldValidatorFunc(fields);
    if (!isValid) {
      this.markFieldAsDirty(fields);
      return false;
    }

    // check rental Price
    const listingTypeValue = this.itemForm.value.listingType;
    if (listingTypeValue != TYPE_AFFICHAGE.SALE.value) {
      const rentalPrice = this.itemForm.value.rentalPrice;
      if (!rentalPrice) {
        this.notificationService.warning(
          'Attention',
          'Veuillez precisier le prix de location pour ce type de bien'
        );
        return false;
      }
    }
    return true;
  }

  validateAdresseSection(): boolean {
    const fields = ['city'];
    const isValid = this.fieldValidatorFunc(fields);
    if (!isValid) {
      this.markFieldAsDirty(fields);
      return false;
    }

    if (!this.fieldValidatorFunc(['address'])) {
      this.notificationService.warning(
        'Attention',
        'Veuillez precisier le lieu sur la carte !'
      );
      return false;
    }


    if (this.listMarkers.length < 1) {
      this.notificationService.warning(
        'Attention',
        'Veuillez precisier le lieu sur la carte !'
      );
      return false;
    }
    return true;
  }

  submit() {
    let result: IPropertyDto = this.itemForm.value;
    console.log("---> result is : ", result);
    delete result.city
    const finalAmnety = result.amneties.filter((item: any) => item.checked).map((item : any) => item.value )
    result.amneties = finalAmnety
    console.log("---> result to send is : ", result);
    this.add(result)
  }

  terminate(data?: any) {
    this.router.navigate(['/dashboard/propriete/liste']);
  }


  handlePreview = (file: NzUploadFile) => {
    if (!file.url && !file["preview"]) {
      this.getBase64(file.originFileObj!, (img: string) => {
        file["preview"] = img;
      });
    }
    this.previewImage = file.url || file["preview"];
    this.previewVisible = true;
  };


  handleUpload = (
    file: any,
    fileList: any[]
  ): boolean | Observable<boolean> => {
    console.log('Liste de Fichier ====> ', fileList);
    this.fileListSet.clear();
    this.fileList.map((file) => this.fileListSet.add(file));
    //  - VERIFIER LA TAILLE DU FICHIER
    const isLt2M = file.size! / 1024 / 1024 < 2; // 2MB;
    if (!isLt2M) {
      console.log('ListeisLt2M ====> ', isLt2M);
      this.notificationService.warning(
        'Image non autorisée',
        'La taille de cette image est beaucoup trop grande'
      );
      return false;
    }

    //  -- VERIFIER QUE LE FICHIER NEST PAS DEJA DANS LA LISTE
    let resultFilter = this.fileList.filter((fe) => fe.name === file.name);
    if (resultFilter.length > 0) {
      this.notificationService.warning(
        'Image de produit déjà chargée',
        'Cette image est déjà incluse dans la liste des images du produit'
      );
      return false;
    }
    //  --- GENERER L IMAGE DU FICHIER
    this.getBase64(file, (img: string) => {
      let ficher: NzUploadFile = file as any;
      ficher.url = img;

      console.log('FROM CALLBACK --------');

      console.log(this.fileList);
      this.fileListSet.add(ficher);
      console.log('FROM CALLBACK --------');
      this.fileList = Array.from(this.fileListSet);
      console.log(this.fileList);
      this.cdr.detectChanges();
    });
   
    return false;
  };

  private getBase64(img: File, callback: (img: string) => void): void {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result!.toString()));
    reader.readAsDataURL(img);
  }
  // ------------

  onLieuxSearch(value: string) {
    this.loadingLocations = true;
    this.searchLieuxChange.next(value);
  }

  listenToAutoCompleteLieuxSearch = () => {
    this.searchLieuxChange
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        debounceTime(500),
        switchMap((name) => this.lieuxService.searchByName(name))
      )
      .subscribe((data: any) => {
        this.listLieu.set(data != null ? data : []);
        console.log(this.listLieu());
        this.loadingLocations = false;
        this.cdr.detectChanges();
      });
  };


  onCitySelected(data : any) {
    console.log("selected city is : ", data)
    this.traceBoundingBox(data)
  }


  private traceBoundingBox(place : ILocation): void {
    // Convert bounding box strings to numbers
    const [minLat, maxLat, minLon, maxLon] = place.boundingbox.map(parseFloat);

    // Create a rectangle for the bounding box
    const bounds = L.latLngBounds(
      L.latLng(minLat, minLon),  // Southwest corner
      L.latLng(maxLat, maxLon)   // Northeast corner
    );

    // Add the rectangle to the map
    this.listBounds.forEach((item : L.Rectangle) => item.remove());
    const newArea = L.rectangle(bounds, {
      color: "#ff7800", 
      weight: 1,
      fillColor: "#ffff00",
      fillOpacity: 0.1
    });
    
    newArea.addTo(this.map!);
    this.listBounds = [newArea]

    // Fit the map view to the bounding box
    this.map!.fitBounds(bounds);

    this.addMarker(L.marker([
      parseFloat(place.lat), 
      parseFloat(place.lon)
    ]))
  }


  fetchPositionInfos(lat: number, lng: number) {
    this.lieuxService
      .searchByCoordinates(lat, lng)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data: any) => {
          if (data != null) {
            console.log("data found is  :: ", data); 
            this.setValueForm("address", data)
          }
        },
      });
  }


  getTypeProprietes() {
    console.log('start get type propriete');
    this.typeproprieteService
      .getAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data: any) => {
          this.listTypePropriete.set(data != null ? data : []);
          console.log(this.listTypePropriete());
        },
      });
  }

  
  getCommodites() {
    console.log('start get commodites');
    this.commoditeService
      .getAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data: any) => {
          console.log(data);
          let arrayOfChecks = data != null ? data.map((item : IPropertyAmnetyDto) => {
            return {
              label : item.title,
              value : item,
              checked : false
            }
          }) : [];

          console.log("amneties :: ", arrayOfChecks);
          this.setValueForm("amneties", arrayOfChecks )
          
        },
      });
  }

  fieldValidatorFunc(arraysOfField: string[]): boolean {
    const result = arraysOfField.filter(
      (control) => !this.itemForm.controls[control].valid
    );
    return result.length == 0;
  }

  markFieldAsDirty(arraysOfField: string[]) {
    arraysOfField.forEach((control) => {
      this.itemForm.controls[control].markAsDirty();
      this.itemForm.controls[control].updateValueAndValidity();
    });
  }

  setValueForm(field: string, value : any) {
    this.itemForm.controls[field].setValue(value);
    this.itemForm.controls[field].updateValueAndValidity();
  }


  // ----------------------------------------

  add(property: IPropertyDto) {
    this.proprieteService.add(property)
    .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (data: any) => {
            if (!FunctionUtils.isObjectEmpty(data)) {
                this.notificationService.success("Succes", 'La proprieté a bien été ajouté');
                this.terminate();
            }  
        }
    });
}

}

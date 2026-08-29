import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IPropertyFeatureDto } from "../../../shared/models/propriete.models";


@Injectable({
    providedIn: 'root',
})
export class CaracteristiqueService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<IPropertyFeatureDto[]>(this.http.getUri(ApiEndpoints.caracteristique.base))
            .pipe(
                map((response: IPropertyFeatureDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des commodités", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: IPropertyFeatureDto): Observable<IPropertyFeatureDto> {
        this.isLoading.set(true);
        return this.http.post<IPropertyFeatureDto>(this.http.getUri(ApiEndpoints.caracteristique.base), data)
            .pipe(
                map((response: IPropertyFeatureDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IPropertyFeatureDto): Observable<IPropertyFeatureDto> {
        this.isLoading.set(true);
        return this.http.put<IPropertyFeatureDto>(this.http.getUri(ApiEndpoints.caracteristique.single(data.id)), data)
            .pipe(
                map((response: IPropertyFeatureDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IPropertyFeatureDto): Observable<IPropertyFeatureDto> {
        this.isLoading.set(true);
        return this.http.delete<IPropertyFeatureDto>(this.http.getUri(ApiEndpoints.caracteristique.single(data.id)))
            .pipe(
                map((response: IPropertyFeatureDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la suppression dd l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    private handleNotification(title: string, err: { error: APIResponse<any> }) {
        console.log(title, err);
        if (err.error && err.error.statusCode <= 500) {
            this.notificationService.warning(title, err.error.message);
            return of({});
        } else {
            const finalMsg = err.error == null ? "" : err.error.message
            this.notificationService.error(title, finalMsg);
            throw ("");
        }

    }

}
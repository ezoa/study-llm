import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IPropertyType } from "../../../shared/models/propriete.models";


@Injectable({
    providedIn: 'root',
})
export class TypeProprieteService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<IPropertyType[]>(this.http.getUri(ApiEndpoints.type_propriete.base))
            .pipe(
                map((response: IPropertyType[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des commodités", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: IPropertyType): Observable<IPropertyType> {
        this.isLoading.set(true);
        return this.http.post<IPropertyType>(this.http.getUri(ApiEndpoints.type_propriete.base), data)
            .pipe(
                map((response: IPropertyType) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IPropertyType): Observable<IPropertyType> {
        this.isLoading.set(true);
        return this.http.put<IPropertyType>(this.http.getUri(ApiEndpoints.type_propriete.single(data.id)), data)
            .pipe(
                map((response: IPropertyType) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IPropertyType): Observable<IPropertyType> {
        this.isLoading.set(true);
        return this.http.delete<IPropertyType>(this.http.getUri(ApiEndpoints.type_propriete.single(data.id)))
            .pipe(
                map((response: IPropertyType) => response),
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
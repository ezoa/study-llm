import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IPropertyDto } from "../../../shared/models/propriete.models";


@Injectable({
    providedIn: 'root',
})
export class ProprietesService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<IPropertyDto[]>(this.http.getUri(ApiEndpoints.proprietes.base))
            .pipe(
                map((response: IPropertyDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des proprietes", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: IPropertyDto) {
        this.isLoading.set(true);
        return this.http.post<IPropertyDto>(this.http.getUri(ApiEndpoints.proprietes.base), data)
            .pipe(
                map((response: IPropertyDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IPropertyDto) {
        this.isLoading.set(true);
        return this.http.put<IPropertyDto>(this.http.getUri(ApiEndpoints.proprietes.single(data.id)), data)
            .pipe(
                map((response: IPropertyDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IPropertyDto) {
        this.isLoading.set(true);
        return this.http.delete<IPropertyDto>(this.http.getUri(ApiEndpoints.proprietes.single(data.id)))
            .pipe(
                map((response: IPropertyDto) => response),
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
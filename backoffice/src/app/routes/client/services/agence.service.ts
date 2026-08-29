import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IAgence } from "../../../shared/models/client.models";


@Injectable({
    providedIn: 'root',
})
export class AgenceService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll(status? : boolean) {
        let params: any = {};
        if(status != null) params.isActive = status; 
        this.isLoading.set(true);
        return this.http.get<IAgence[]>(this.http.getUri(ApiEndpoints.agence.base), { params })
            .pipe(
                map((response: IAgence[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des agences", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: IAgence): Observable<IAgence> {
        this.isLoading.set(true);
        return this.http.post<IAgence>(this.http.getUri(ApiEndpoints.agence.base), data)
            .pipe(
                map((response: IAgence) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'agence", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IAgence): Observable<IAgence> {
        this.isLoading.set(true);
        return this.http.put<IAgence>(this.http.getUri(ApiEndpoints.agence.single(data.id)), data)
            .pipe(
                map((response: IAgence) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'agence", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IAgence): Observable<IAgence> {
        this.isLoading.set(true);
        return this.http.delete<IAgence>(this.http.getUri(ApiEndpoints.agence.single(data.id)))
            .pipe(
                map((response: IAgence) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la suppression dd l'agence", err)),
                finalize(() => this.isLoading.set(false))
            );
    }



     //  ------------ 
     public activate(data: IAgence): Observable<IAgence> {
        this.isLoading.set(true);
        return this.http.put<IAgence>(this.http.getUri(ApiEndpoints.agence.activate(data.id)), data)
            .pipe(
                map((response: IAgence) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la suppression dd l'agence", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


     //  ------------ 
     public desactivate(data: IAgence): Observable<IAgence> {
        this.isLoading.set(true);
        return this.http.put<IAgence>(this.http.getUri(ApiEndpoints.agence.deactivate(data.id)), data)
            .pipe(
                map((response: IAgence) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la suppression dd l'agence", err)),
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
import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { ILocationTypeDto } from "../../../shared/models/lieux.model";



@Injectable({
    providedIn: 'root',
})
export class TypeLieuxService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<ILocationTypeDto[]>(this.http.getUri(ApiEndpoints.type_lieux.base))
            .pipe(
                map((response: ILocationTypeDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des types de lieux", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: ILocationTypeDto): Observable<ILocationTypeDto> {
        this.isLoading.set(true);
        return this.http.post<ILocationTypeDto>(this.http.getUri(ApiEndpoints.type_lieux.base), data)
            .pipe(
                map((response: ILocationTypeDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation du type de lieu", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: ILocationTypeDto): Observable<ILocationTypeDto> {
        this.isLoading.set(true);
        return this.http.put<ILocationTypeDto>(this.http.getUri(ApiEndpoints.type_lieux.single(data.id)), data)
            .pipe(
                map((response: ILocationTypeDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification du type de lieu", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: ILocationTypeDto): Observable<ILocationTypeDto> {
        this.isLoading.set(true);
        return this.http.delete<ILocationTypeDto>(this.http.getUri(ApiEndpoints.type_lieux.single(data.id)))
            .pipe(
                map((response: ILocationTypeDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la suppression du type de lieu", err)),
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
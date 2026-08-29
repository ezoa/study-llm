import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IPropertyAmnetyDto } from "../../../shared/models/propriete.models";


@Injectable({
    providedIn: 'root',
})
export class CommoditesService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<IPropertyAmnetyDto[]>(this.http.getUri(ApiEndpoints.commodite.base))
            .pipe(
                map((response: IPropertyAmnetyDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des commodités", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: IPropertyAmnetyDto): Observable<IPropertyAmnetyDto> {
        this.isLoading.set(true);
        return this.http.post<IPropertyAmnetyDto>(this.http.getUri(ApiEndpoints.commodite.base), data)
            .pipe(
                map((response: IPropertyAmnetyDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IPropertyAmnetyDto): Observable<IPropertyAmnetyDto> {
        this.isLoading.set(true);
        return this.http.put<IPropertyAmnetyDto>(this.http.getUri(ApiEndpoints.commodite.single(data.id)), data)
            .pipe(
                map((response: IPropertyAmnetyDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IPropertyAmnetyDto): Observable<IPropertyAmnetyDto> {
        this.isLoading.set(true);
        return this.http.delete<IPropertyAmnetyDto>(this.http.getUri(ApiEndpoints.commodite.single(data.id)))
            .pipe(
                map((response: IPropertyAmnetyDto) => response),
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
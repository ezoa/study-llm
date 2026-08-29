import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { ILocationDto } from "../../../shared/models/lieux.model";


@Injectable({
    providedIn: 'root',
})
export class LieuxService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public getAll() {
        this.isLoading.set(true);
        return this.http.get<ILocationDto[]>(this.http.getUri(ApiEndpoints.lieux.base))
            .pipe(
                map((response: ILocationDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des commodités", err)),
                finalize(() => this.isLoading.set(false))
            );
    }



    public search(name : string) {
        if (name.length < 1 ) {
            return this.getAll()
        }
        this.isLoading.set(true);
        return this.http.get<ILocationDto[]>(this.http.getUri(ApiEndpoints.lieux.find(name)))
            .pipe(
                map((response: ILocationDto[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des commodités", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    public add(data: ILocationDto): Observable<ILocationDto> {
        this.isLoading.set(true);
        return this.http.post<ILocationDto>(this.http.getUri(ApiEndpoints.lieux.base), data)
            .pipe(
                map((response: ILocationDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la creation de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: ILocationDto): Observable<ILocationDto> {
        this.isLoading.set(true);
        return this.http.put<ILocationDto>(this.http.getUri(ApiEndpoints.lieux.single(data.id)), data)
            .pipe(
                map((response: ILocationDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur a la modification de l'admin", err)),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: ILocationDto): Observable<ILocationDto> {
        this.isLoading.set(true);
        return this.http.delete<ILocationDto>(this.http.getUri(ApiEndpoints.lieux.single(data.id)))
            .pipe(
                map((response: ILocationDto) => response),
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
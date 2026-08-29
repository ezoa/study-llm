import { Injectable, inject, signal } from "@angular/core";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { ApiHttpService } from "../../core/requester/api-http.service";
import { APIResponse } from "../../core/models/base-api-response";
import { ILocation } from "../models/lieux.model";
import { ApiEndpoints } from "../../../environments/api-endpoint";


@Injectable({
    providedIn: 'root',
})
export class LieuxService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public searchByName(name : string) {
        this.isLoading.set(true);
        return this.http.get<ILocation[]>(ApiEndpoints.lieux.search(name))
            .pipe(
                map((response: ILocation[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des lieux", err)),
                finalize(() => this.isLoading.set(false))
            );
    }

    public searchByCoordinates(lat : number, lng : number) {
        this.isLoading.set(true);
        return this.http.get<ILocation[]>(ApiEndpoints.lieux.reverse(lat, lng))
            .pipe(
                map((response: ILocation[]) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur au chargement des lieux", err)),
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
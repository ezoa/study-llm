import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { IRole } from "../../../shared/models/admin.models";


@Injectable({
    providedIn: 'root',
})
export class AdministrateurRoleService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    //  ------------ 
    public getAll(): Observable<IRole[]> {
        this.isLoading.set(true);
        return this.http.get<IRole[]>(this.http.getUri(ApiEndpoints.roleAdmin.base))
            .pipe(
                map((response: APIResponse<IRole[]>) => response.data || []),
                catchError((err: APIResponse<any>) => {
                    console.log("err on listing admin roles", err);
                    this.notificationService.error("Erreur au chargement des roles", err.message);
                    return of([]);
                }),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public add(data: IRole): Observable<IRole> {
        this.isLoading.set(true);
        return this.http.post<IRole>(this.http.getUri(ApiEndpoints.roleAdmin.base), data)
            .pipe(
                map((response: APIResponse<IRole>) => response.data),
                catchError((err: APIResponse<any>) => {
                    console.log("error on creating admin role", err);
                    this.notificationService.error("Erreur a la creation du role", err.message);
                    throw ("");
                }),
                finalize(() => this.isLoading.set(false))
            );
    }

    //  ------------ 
    public update(data: IRole): Observable<IRole> {
        this.isLoading.set(true);
        return this.http.put<IRole>(this.http.getUri(ApiEndpoints.roleAdmin.single(data.id)), data)
            .pipe(
                map((response: APIResponse<IRole>) => response.data),
                catchError((err: APIResponse<any>) => {
                    console.log("error on updating admin role", err);
                    this.notificationService.error("Erreur a la modification du role", err.message);
                    throw ("");
                }),
                finalize(() => this.isLoading.set(false))
            );
    }


    //  ------------ 
    public delete(data: IRole): Observable<IRole> {
        this.isLoading.set(true);
        return this.http.delete<IRole>(this.http.getUri(ApiEndpoints.roleAdmin.single(data.id)))
            .pipe(
                map((response: APIResponse<IRole>) => response.data),
                catchError((err: APIResponse<any>) => {
                    console.log("error on deleteing admin role", err);
                    this.notificationService.error("Erreur a la suppression du role", err.message);
                    return of({});
                }),
                finalize(() => this.isLoading.set(false))
            );
    }

    public getPermissions() {
        this.isLoading.set(true);
        return this.http.get<string[]>(this.http.getUri(ApiEndpoints.roleAdmin.permissions))
            .pipe(
                map((response: APIResponse<string[]>) => response.data),
                catchError((err: APIResponse<any>) => {
                    console.log("err on listing admin roles", err);
                    //this.notificationService.error("Erreur au chargement des permissions", err.message);
                    return of(undefined);
                }),
                finalize(() => this.isLoading.set(false))
            );
    }
}
import { Injectable, inject, signal } from "@angular/core";
import { ApiHttpService } from "../../../core/requester/api-http.service";
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ApiEndpoints } from "../../../../environments/api-endpoint";
import { APIResponse } from "../../../core/models/base-api-response";
import { catchError, finalize, map, Observable, of } from 'rxjs';
import { ITokenResponseDto } from "../../../shared/models/token-response.models";
import { ILogin } from "../../../shared/models/login.models";


@Injectable({
    providedIn: 'root',
})
export class AuthService {

    http = inject(ApiHttpService);
    notificationService = inject(NzNotificationService);

    // signals
    isLoading = signal(false);

    public login(loginDto: ILogin) {
        this.isLoading.set(true);
        return this.http.post<ITokenResponseDto>(this.http.getUri(ApiEndpoints.auth.login), loginDto)
            .pipe(
                map((response: ITokenResponseDto) => response),
                catchError((err: { error: APIResponse<any> }) => this.handleNotification("Erreur de connexion", err)),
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
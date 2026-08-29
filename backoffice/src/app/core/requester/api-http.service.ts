// Angular Modules
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TokenResponse } from '../models/token.response';

@Injectable({
  providedIn: 'root',
})
export class ApiHttpService {
  private http = inject(HttpClient);
  private authLocalStorageToken = `${environment.userKeyData}`;

  public get<T>(url: string, options?: any): Observable<any> {
    return this.http.get(url, {
      headers: this.getHeaders(options?.isRefreshToken, options?.passToken),
      ...options
    });
  }
  public post<T>(url: string, data: any, options?: any): Observable<any> {
    return this.http.post(url, data, {
      headers: this.getHeaders(options?.isRefreshToken, options?.passToken),
      ...options
    });
  }
  public put<T>(url: string, data: any, options?: any): Observable<any> {
    return this.http.put(url, data, {
      headers: this.getHeaders(options?.isRefreshToken, options?.passToken),
      ...options
    });
  }
  public delete<T>(url: string, options?: any): Observable<any> {
    return this.http.delete(url, {
      headers: this.getHeaders(options?.isRefreshToken, options?.passToken),
      ...options
    });
  }

  public event(url: string, options?: any) {
    return this.http.delete(url, options);
  }

  public getUri(url: string) {
    return `${environment.apiURL}${url}`
  }

  private getHeaders(isRefreshToken: boolean, shouldPassToken = false): HttpHeaders {
    let headers = new HttpHeaders();
    headers = headers.set(
      'frontend-requester',
      environment.frontendRequester
    );
    if (shouldPassToken) {
      headers = headers.set(
        'Authorization',
        this.getBearerOrRefreshToken(isRefreshToken)
      );
    }


    return headers;
  }

  public getBearerOrRefreshToken(isRefreshToken: boolean) {
    try {
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      if (!lsValue) {
        return ' ';
      }
      const authData: any = JSON.parse(lsValue);
      return `Bearer ${isRefreshToken ? authData.refreshToken : authData.accessToken
        }`;
    } catch (error) {
      console.error(error);
      return ' ';
    }
  }
}

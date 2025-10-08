import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { LoaderServiceService } from "./LoaderService/loader-service.service";
import { finalize, Observable } from "rxjs";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class LoaderInterceptor implements HttpInterceptor {
    private totalRequests = 0;
    private timerId: any = null;

    constructor(private loaderService: LoaderServiceService) { }

    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        this.totalRequests++;
        console.log('Loader Interceptor is running for URL:', request.url);
        if (this.totalRequests === 1) {
            this.timerId = setTimeout(() => {
                if (this.totalRequests > 0) {
                    this.loaderService.show();
                }
            }, 0.2);
        }

        return next.handle(request).pipe(
            finalize(() => {
                this.totalRequests--;
                if (this.totalRequests === 0) {
                    clearTimeout(this.timerId);

                    this.loaderService.hide();
                }
            })
        );
    }
}

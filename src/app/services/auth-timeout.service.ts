import { Injectable, NgZone } from "@angular/core";
import { Route, Router } from "@angular/router";


@Injectable({
    providedIn: 'root',
})

export class AuthTimeoutService {

    private timeout: any;
    private readonly TimeOut_Duration = 5 * 60 * 1000;

    constructor(private router: Router, private ngZone: NgZone) {
        this.startWatching();
    }
    startWatching() {
        this.resetTimer();
        ['click', 'mousemove', 'keydown', 'scroll'].forEach(event => {
            window.addEventListener(event, () => this.resetTimer());
        });

    }
    resetTimer() {
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
            this.timeoutLogout();
        }, this.TimeOut_Duration);
    }
    timeoutLogout() {
        localStorage.removeItem('seller');
        console.warn("localstorage cleared");
        this.ngZone.run(() => {
            this.router.navigate(['/']);
        })

    }
}
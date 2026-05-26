import { Injectable, inject } from '@angular/core';

import { HttpClient }
    from '@angular/common/http';

import { RANDOM_USERS }
    from './api.urls';

@Injectable({
    providedIn: 'root'
})
export class UserApi {

    private http = inject(HttpClient);

    getUsers() {

        return this.http.get(
            RANDOM_USERS
        );

    }
}
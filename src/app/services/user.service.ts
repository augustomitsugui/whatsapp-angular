import {
    Injectable,
    inject,
    signal
} from '@angular/core';

import { UserApi }
    from '../api/user.api';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private api = inject(UserApi);

    users = signal<any[]>([]);

    loadUsers() {

        this.api.getUsers()
            .subscribe((data: any) => {

                this.users.set(
                    data.results
                );

            });

    }
}
import {
    Injectable,
    signal
} from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ChatSelectedService {

    selectedChat =
        signal<any | null>(null);

    setChat(user: any) {

        this.selectedChat.set(user);

    }
}
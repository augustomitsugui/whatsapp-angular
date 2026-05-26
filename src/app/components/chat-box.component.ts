import {
    Component,
    inject
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import { UserService }
    from '../services/user.service';

import { ChatSelectedService }
    from '../services/chat-selected.service';

@Component({
    selector: 'app-chat-box',

    standalone: true,

    imports: [CommonModule],

    template: `
        <div class="chat-box">
        	<div class="chat-header">
        		<h1>Conversas</h1>
        	</div>
        	<div class="chat-list">
        		<div class="chat-item" *ngFor="let user of users();trackBy: userTrackBy" (click)="selectChat(user)">
        			<img [src]="user.picture.medium" />
        			<div class="chat-info">
        				<h3>{{ user.name.first }}</h3>
        				<p>{{ user.email }}</p>
        			</div>
        		</div>
        	</div>
        </div>`,

    styles: [`
        .chat-box {
            width: 360px;
            max-height: calc(100vh - 64px);
            background: white;
            border-right: 1px solid #e5e7eb;
            display: flex;
            flex-direction: column;
        }
        .chat-header {
            padding: 20px;
            border-bottom:
                1px solid #f3f4f6;
        }
        .chat-header h1 {
            margin: 0;
            font-size: 2rem;
            font-weight: 700;
            color: #111827;
        }
        .chat-list {
            flex: 1;
            overflow-y: auto;
        }
        .chat-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 16px 20px;
            cursor: pointer;
            transition:
                background 0.2s ease;
        }
        .chat-item:hover {
            background: #f9fafb;
        }
        .chat-item img {
            width: 52px;
            height: 52px;
            border-radius: 50%;
            object-fit: cover;
        }
        .chat-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        .chat-info h3 {
            margin: 0;
            font-size: 1rem;
            font-weight: 700;
            color: #111827;
        }
        .chat-info p {
            margin: 0;
            color: #6b7280;
            font-size: 0.9rem;
        }`]
})
export class ChatBoxComponent {

    private userService =
        inject(UserService);

    private selectedService =
        inject(ChatSelectedService);

    users = this.userService.users;

    userTrackBy(
        _index: number,
        user: any
    ) {
        return user?.login?.uuid;
    }

    selectChat(user: any) {

        this.selectedService.setChat(user);

    }

    constructor() {

        this.userService.loadUsers();

    }
}
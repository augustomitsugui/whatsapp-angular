import {
    Component,
    inject
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import { ChatSelectedService }
    from '../services/chat-selected.service';

@Component({
    selector: 'app-header-content',

    standalone: true,

    imports: [CommonModule],

    template: `
        <div class="header" *ngIf="user()">
        	<img [src]="user().picture.medium" />
        	<div class="header-info">
        		<h2>{{ user().name.first }}</h2>
        		<p>online</p>
        	</div>
        </div>`,

    styles: [`
        .header {
            width: 100%;
            height: 80px;
            background: white;
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 0 24px;
            box-sizing: border-box;
        }
        .header img {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            object-fit: cover;
        }
        .header-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        .header-info h2 {
            margin: 0;
            font-size: 1rem;
            color: #111827;
        }
        .header-info p {
            margin: 0;
            font-size: 0.9rem;
            color: #10b981;
        }`]
})
export class HeaderContentComponent {

    private selectedService =
        inject(ChatSelectedService);

    user =
        this.selectedService.selectedChat;
}
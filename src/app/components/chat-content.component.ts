import {
    Component,
    inject
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import { ChatSelectedService }
    from '../services/chat-selected.service';

@Component({
    selector: 'app-chat-content',

    standalone: true,

    imports: [CommonModule],

    template: `
        <div class="messages" *ngIf="user()">
        	<div class="message received">Ola meu nome e {{ user().name.first }}</div>
        	<div class="message mine">edai</div>
        	<div class="message received">Vc quer fazer o cartao das lojas C&A?</div>
        	<div class="message mine">nao</div>
            <div class="message received">Me manda uma mensagem nesse email se quise</div>
            <div class="message received">{{ user().email }}</div>
        </div>
        <div class="empty-chat" *ngIf="!user()">selecione uma conversa</div>`,

    styles: [`
        :host {
            display: flex;
            flex-direction: column;
            flex: 1;
            min-height: 0;
        }
        .messages {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 24px;
            background: #efeae2;
            height: 100%;
            overflow-y: auto;
            box-sizing: border-box;
        }
        .message {
            max-width: 320px;
            padding: 12px 14px;
            border-radius: 14px;
            font-size: 0.95rem;
            line-height: 1.4;
        }
        .received {
            background: white;
            align-self: flex-start;
        }
        .mine {
            background: #d9fdd3;
            align-self: flex-end;
        }
        .empty-chat {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #efeae2;
            color: #6b7280;
            font-size: 1rem;
        }`]
})
export class ChatContentComponent {

    private selectedService =
        inject(ChatSelectedService);

    user = this.selectedService.selectedChat;
}
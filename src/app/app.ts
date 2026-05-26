
import { Component } from '@angular/core';
// import { TaskFormComponent } from '../components/task-form.component';
import { ChatBoxComponent } from './components/chat-box.component';
import { HeaderContentComponent } from './components/header-content.component';
import { ChatContentComponent } from './components/chat-content.component';
import { SideMenuComponent } from './components/side-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SideMenuComponent, ChatBoxComponent, HeaderContentComponent, ChatContentComponent],
  template: `
    <main class="min-h-screen bg-gray-100 p-8">
    	<div class="max-w-full mx-auto">
    		<div class="flex gap-6" style="height: calc(100vh - 64px);">
    			<app-side-menu></app-side-menu>
    			<app-chat-box></app-chat-box>
    			<div class="flex-1 flex flex-col">
    				<app-header-content />
    				<app-chat-content />
    			</div>
    		</div>
    	</div>
    </main>`,
  styles: [`
    main {
      background: #dbdbdb;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    `]
})

export class App { }

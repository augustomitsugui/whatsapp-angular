import { Component } from '@angular/core';

@Component({
    selector: 'app-side-menu',
    standalone: true,
    template: `
        <aside class="side">
        	<div class="side-inner">
        		<button class="icon-btn active">💬</button>
        		<button class="icon-btn">📞</button>
        		<button class="icon-btn">⏱️</button>
        		<div class="spacer"></div>
        		<button class="icon-btn">⚙️</button>
        		<div class="avatar">
        			<img src="https://i.pravatar.cc/60?img=1" alt="user" />
        		</div>
        	</div>
        </aside>`,
    styles: [`
        .side {
            height: 92vh;
            width: 64px;
            background: white;
            border-right: 1px solid #e5e7eb;
            display: flex;
            align-items: stretch;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
        }
        .side-inner {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 12px 8px;
            gap: 12px;
            width: 100%;
        }
        .icon-btn {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            border: none;
            background: transparent;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #4b5563;
        }
        .icon-btn.active {
            background: #10b98122;
            color: #047857;
        }
        .spacer {
            flex: 1;
        }
        .avatar img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid white;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
        }`]
})
export class SideMenuComponent { }

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { ToastComponent } from './shared/toast/toast.component';
import { ChatbotWidget } from './chatbot/chatbot-widget/chatbot-widget';

/**
 * Composant racine de l'application gérant le layout général.
 */

@Component({
 selector: 'app-root',
 standalone: true,
  imports: [RouterOutlet, SidebarComponent, ToastComponent, ChatbotWidget],
 templateUrl: './app.component.html',
 styleUrls: ['./app.component.css'],
})
export class AppComponent {
 title = 'LOCAL_PARTNER Dashboard — Tunisia Invest';
}

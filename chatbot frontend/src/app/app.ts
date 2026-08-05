import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatbotWidget } from './chatbot/chatbot-widget/chatbot-widget';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ChatbotWidget],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'chatbot-widget';
}
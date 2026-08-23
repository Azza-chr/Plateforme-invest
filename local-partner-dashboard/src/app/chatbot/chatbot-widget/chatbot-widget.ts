import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatbotService } from '../chatbot';
import { ChatbotStateService } from '../chatbot-state.service';
import { ChatBubble } from '../chatbot.model';
import { TRANSLATIONS, ChatbotTranslations } from '../chatbot.translations';

type SupportedLanguage = 'fr' | 'en' | 'ar';

@Component({
  selector: 'app-chatbot-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot-widget.html',
  styleUrl: './chatbot-widget.css'
})
export class ChatbotWidget implements OnInit, OnDestroy {
  isOpen = false;
  isFullscreen = false;
  userInput = '';
  isBotTyping = false;
  currentRole: string | null = null;

  currentLanguage: SupportedLanguage = 'fr';
  t: ChatbotTranslations = TRANSLATIONS['fr'];
  availableLanguages: SupportedLanguage[] = ['fr', 'en', 'ar'];

  messages: ChatBubble[] = [];
  suggestions: string[] = [];
  lastUserQuestion = '';
  isRecording = false;
  speechSupported = true;
  private recognition: any;

  private subscriptions = new Subscription();

  constructor(
    private chatbotService: ChatbotService,
    private stateService: ChatbotStateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.stateService.isOpen$.subscribe(open => this.isOpen = open)
    );

    this.subscriptions.add(
      this.stateService.currentRole$.subscribe(role => {
        this.currentRole = role;
      })
    );

    this.currentLanguage = this.detectBrowserLanguage();
    this.applyLanguage(this.currentLanguage);
    this.initSpeechRecognition();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private detectBrowserLanguage(): SupportedLanguage {
    const browserLang = navigator.language.slice(0, 2).toLowerCase();
    if (this.availableLanguages.includes(browserLang as SupportedLanguage)) {
      return browserLang as SupportedLanguage;
    }
    return 'fr';
  }

  setLanguage(lang: SupportedLanguage): void {
    this.currentLanguage = lang;
    this.applyLanguage(lang);
  }

  private applyLanguage(lang: SupportedLanguage): void {
    this.t = TRANSLATIONS[lang];
    if (this.messages.length <= 1) {
      this.messages = [{ sender: 'bot', text: this.getWelcomeMessage(), lang: this.currentLanguage }];
    }
    this.suggestions = this.getSuggestions();
  }

  toggleWidget(): void {
    this.stateService.toggle();
  }

  toggleFullscreen(): void {
    this.isFullscreen = !this.isFullscreen;
  }

  getWelcomeMessage(): string {
    const messages = this.t.welcomeMessages;
    switch (this.currentRole) {
      case 'INVESTOR': return messages.INVESTOR;
      case 'PARTNER': return messages.PARTNER;
      case 'LOCAL_PARTNER': return messages.LOCAL_PARTNER;
      case 'ADMIN': return messages.ADMIN;
      default: return messages.default;
    }
  }

  getSuggestions(): string[] {
    const suggestions = this.t.suggestions;
    switch (this.currentRole) {
      case 'INVESTOR': return suggestions.INVESTOR;
      case 'PARTNER': return suggestions.PARTNER;
      case 'LOCAL_PARTNER': return suggestions.LOCAL_PARTNER;
      case 'ADMIN': return suggestions.ADMIN;
      default: return suggestions.default;
    }
  }

  sendSuggestion(question: string): void {
    this.userInput = question;
    this.sendMessage();
  }

  sendMessage(): void {
    const text = this.userInput.trim();
    if (!text) return;

    this.lastUserQuestion = text;

    this.messages.push({ sender: 'user', text, lang: this.currentLanguage });
    this.userInput = '';
    this.isBotTyping = true;
    this.cdr.detectChanges();

    this.chatbotService.sendMessage(text, this.currentRole, this.currentLanguage).subscribe({
      next: (reply) => {
        this.messages.push({
          sender: 'bot',
          text: reply.message,
          requiresExpert: reply.requiresExpert,
          lang: this.currentLanguage
        });
        this.isBotTyping = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.messages.push({
          sender: 'bot',
          text: 'Une erreur est survenue. Merci de réessayer plus tard.',
          lang: this.currentLanguage
        });
        this.isBotTyping = false;
        this.cdr.detectChanges();
        console.error('Chatbot error:', err);
      }
    });
  }

  getExpertButtonLabel(msgLang: string | undefined): string {
    const lang = (msgLang ?? this.currentLanguage) as SupportedLanguage;
    return TRANSLATIONS[lang].expertButton;
  }

  goToExpertPage(): void {
    const encodedQuestion = encodeURIComponent(this.lastUserQuestion);
    window.location.href = `/consultation?question=${encodedQuestion}`;
  }

  clearConversation(): void {
    this.messages = [{ sender: 'bot', text: this.getWelcomeMessage(), lang: this.currentLanguage }];
    this.suggestions = this.getSuggestions();
  }

  private initSpeechRecognition(): void {
  const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognitionApi) {
    this.speechSupported = false;
    return;
  }

  this.recognition = new SpeechRecognitionApi();
  this.recognition.continuous = false;
  this.recognition.interimResults = false;

  this.recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    this.userInput = transcript;
    this.isRecording = false;
    this.cdr.detectChanges();
  };

  this.recognition.onerror = () => {
    this.isRecording = false;
    this.cdr.detectChanges();
  };

  this.recognition.onend = () => {
    this.isRecording = false;
    this.cdr.detectChanges();
  };
}

toggleVoiceInput(): void {
  if (!this.recognition || this.isRecording) {
    this.recognition?.stop();
    this.isRecording = false;
    return;
  }

  // On indique a l'API dans quelle langue ecouter, selon la langue active du widget
  const langMap: Record<SupportedLanguage, string> = {
    fr: 'fr-FR',
    en: 'en-US',
    ar: 'ar-TN'
  };
  this.recognition.lang = langMap[this.currentLanguage];

  this.isRecording = true;
  this.recognition.start();
}
}
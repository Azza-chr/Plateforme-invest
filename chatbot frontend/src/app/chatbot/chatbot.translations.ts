export interface ChatbotTranslations {
  headerTitle: string;
  headerStatus: string;
  inputPlaceholder: string;
  expertButton: string;
  clearButtonTitle: string;
  fullscreenButtonTitle: string;
  minimizeButtonTitle: string;
  welcomeMessages: {
    default: string;
    INVESTOR: string;
    PARTNER: string;
    LOCAL_PARTNER: string;
    ADMIN: string;
  };
  suggestions: {
    default: string[];
    INVESTOR: string[];
    PARTNER: string[];
    LOCAL_PARTNER: string[];
    ADMIN: string[];
  };
}

export const TRANSLATIONS: Record<'fr' | 'en' | 'ar', ChatbotTranslations> = {

  fr: {
    headerTitle: 'Assistant Tunisia Invest',
    headerStatus: 'En ligne',
    inputPlaceholder: 'Écrivez votre question...',
    expertButton: 'Consulter un Expert',
    clearButtonTitle: 'Effacer la conversation',
    fullscreenButtonTitle: 'Agrandir',
    minimizeButtonTitle: 'Réduire',
    welcomeMessages: {
      default: "Bonjour ! Je suis l'assistant Invest. Comment puis-je vous aider à en savoir plus sur l'investissement en Tunisie ?",
      INVESTOR: "Bonjour ! Comment puis-je vous aider à trouver des opportunités d'investissement ?",
      PARTNER: 'Bonjour ! Avez-vous des questions sur la gestion de vos services ou votre visibilité ?',
      LOCAL_PARTNER: "Bonjour ! Comment puis-je vous aider avec la publication de vos annonces ?",
      ADMIN: 'Bonjour ! Des questions sur la gestion de la plateforme ?'
    },
    suggestions: {
      default: [
        'Comment créer un compte ?',
        'Quelles sont les zones franches en Tunisie ?',
        'Quels sont les avantages fiscaux ?'
      ],
      INVESTOR: [
        'Quels secteurs sont prioritaires ?',
        'Comment contacter un partenaire ?',
        'Quelles sont les zones franches ?'
      ],
      PARTNER: [
        'Comment publier mes services ?',
        'Comment obtenir le badge ?'
      ],
      LOCAL_PARTNER: [
        'Comment gérer mes annonces ?',
        'Comment publier une annonce ?'
      ],
      ADMIN: [
        'Comment modérer le contenu ?',
        'Comment gérer les utilisateurs ?'
      ]
    }
  },

  en: {
    headerTitle: 'Tunisia Invest Assistant',
    headerStatus: 'Online',
    inputPlaceholder: 'Type your question...',
    expertButton: 'Consult an Expert',
    clearButtonTitle: 'Clear conversation',
    fullscreenButtonTitle: 'Expand',
    minimizeButtonTitle: 'Minimize',
    welcomeMessages: {
      default: "Hello! I'm the Invest assistant. How can I help you learn more about investing in Tunisia?",
      INVESTOR: 'Hello! How can I help you find investment opportunities?',
      PARTNER: 'Hello! Do you have questions about managing your services or visibility?',
      LOCAL_PARTNER: 'Hello! How can I help you with publishing your listings?',
      ADMIN: 'Hello! Any questions about platform management?'
    },
    suggestions: {
      default: [
        'How do I create an account?',
        'What are the free zones in Tunisia?',
        'What are the tax advantages?'
      ],
      INVESTOR: [
        'Which sectors are prioritized?',
        'How do I contact a partner?',
        'What are the free zones?'
      ],
      PARTNER: [
        'How do I publish my services?',
        'How do I get the badge?'
      ],
      LOCAL_PARTNER: [
        'How do I manage my listings?',
        'How do I publish a listing?'
      ],
      ADMIN: [
        'How do I moderate content?',
        'How do I manage users?'
      ]
    }
  },

  ar: {
    headerTitle: 'مساعد تونس للاستثمار',
    headerStatus: 'متصل',
    inputPlaceholder: 'اكتب سؤالك...',
    expertButton: 'استشارة خبير',
    clearButtonTitle: 'مسح المحادثة',
    fullscreenButtonTitle: 'تكبير',
    minimizeButtonTitle: 'تصغير',
    welcomeMessages: {
      default: 'مرحبا! أنا مساعد الاستثمار. كيف يمكنني مساعدتك لمعرفة المزيد عن الاستثمار في تونس؟',
      INVESTOR: 'مرحبا! كيف يمكنني مساعدتك في إيجاد فرص استثمارية؟',
      PARTNER: 'مرحبا! هل لديك أسئلة حول إدارة خدماتك أو ظهورك؟',
      LOCAL_PARTNER: 'مرحبا! كيف يمكنني مساعدتك في نشر إعلاناتك؟',
      ADMIN: 'مرحبا! هل لديك أسئلة حول إدارة المنصة؟'
    },
    suggestions: {
      default: [
        'كيف أنشئ حسابا؟',
        'ما هي المناطق الحرة في تونس؟',
        'ما هي المزايا الضريبية؟'
      ],
      INVESTOR: [
        'ما هي القطاعات ذات الأولوية؟',
        'كيف أتواصل مع شريك؟',
        'ما هي المناطق الحرة؟'
      ],
      PARTNER: [
        'كيف أنشر خدماتي؟',
        'كيف أحصل على الشارة؟'
      ],
      LOCAL_PARTNER: [
        'كيف أدير إعلاناتي؟',
        'كيف أنشر إعلانا؟'
      ],
      ADMIN: [
        'كيف أراقب المحتوى؟',
        'كيف أدير المستخدمين؟'
      ]
    }
  }
};
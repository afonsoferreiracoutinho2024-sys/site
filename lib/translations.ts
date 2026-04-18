export const LANGS = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "pt", label: "PT" },
];

export const translations: Record<string, TranslationType> = {
  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      about: "À propos",
      testimonials: "Avis",
      contact: "Contact",
      quote: "Demander un devis",
    },
    hero: {
      overline: "Hardtek · Informatique de confiance",
      title1: "Solutions informatiques",
      title2: "rapides et fiables",
      subtitle:
        "Réparation, optimisation, vente et configuration. Hardtek redonne à vos appareils toute leur puissance — propre, rapide, fiable.",
      ctaQuote: "Demander un devis",
      ctaContact: "Contact rapide",
      statsTitle: "Pourquoi Hardtek",
      stats: [
        { k: "24h", v: "Délai moyen" },
        { k: "100%", v: "Transparence" },
        { k: "5★", v: "Note clients" },
      ],
    },
    services: {
      overline: "Nos services",
      title: "Tout pour garder vos appareils au top",
      subtitle:
        "Une offre complète : diagnostic, réparation, configuration et vente. Matériel neuf, accessoires et outils.",
      repair: {
        label: "Réparation & maintenance",
        items: [
          "Réparation PC et ordinateurs portables",
          "Suppression de virus et malwares",
          "Optimisation des performances",
          "Résolution de problèmes système",
        ],
      },
      config: {
        label: "Configuration & montage",
        items: [
          "Montage de PC sur mesure",
          "Installation et configuration PC",
          "Paramétrage logiciels et systèmes",
          "Mises à jour et optimisation",
        ],
      },
      sales: {
        label: "Vente",
        items: [
          "Ordinateurs et PC",
          "Smartphones",
          "Accessoires informatiques",
          "Outils et matériel",
        ],
      },
      cta: "Discuter de mon besoin",
    },
    about: {
      overline: "À propos de Hardtek",
      title: "Rendre vos appareils rapides, propres et fiables.",
      p1: "Hardtek est un atelier informatique basé en Suisse, à Orbe. Nous intervenons sur tous les ordinateurs et smartphones — avec une promesse simple : un service propre, rapide et transparent.",
      p2: "Notre mission : redonner vie à vos appareils, sans jargon ni coûts cachés. Un diagnostic clair, un devis franc, un travail soigné.",
      values: [
        { title: "Efficacité", desc: "Diagnostic rapide et délais tenus." },
        { title: "Transparence", desc: "Devis clair, aucun frais caché." },
        { title: "Qualité", desc: "Un travail soigné, garanti." },
      ],
    },
    testimonials: {
      overline: "Avis clients",
      title: "Ils nous font confiance",
      items: [
        {
          name: "Sophie M.",
          role: "Orbe, Suisse",
          quote:
            "Mon PC était devenu lent et plein de virus. Hardtek m'a tout nettoyé en 24h, comme neuf !",
        },
        {
          name: "Julien R.",
          role: "Yverdon",
          quote:
            "Service rapide, prix juste et équipe super pro. Je recommande les yeux fermés.",
        },
        {
          name: "Amélie D.",
          role: "Lausanne",
          quote:
            "J'ai acheté un PC reconditionné chez eux. Qualité top et conseils parfaits.",
        },
        {
          name: "Marc B.",
          role: "Vallorbe",
          quote:
            "Configuration complète de mon poste de travail. Tout fonctionne parfaitement.",
        },
      ],
    },
    contact: {
      overline: "Contact",
      title: "Un problème ? Un projet ? Parlons-en.",
      subtitle:
        "Écrivez-nous — nous répondons généralement en moins de 24h.",
      phone: "Téléphone",
      email: "Email",
      address: "Adresse",
      form: {
        name: "Nom",
        email: "Email",
        service: "Service souhaité",
        message: "Votre message",
        send: "Envoyer",
        sending: "Envoi…",
        success: "Message envoyé ! Nous revenons vers vous très vite.",
        error: "Impossible d'envoyer le message. Réessayez.",
        selectService: "Sélectionnez un service",
        services: [
          "Réparation PC",
          "Montage de PC sur mesure",
          "Suppression de virus",
          "Optimisation",
          "Configuration",
          "Achat / Vente",
          "Autre",
        ],
      },
    },
    footer: {
      tagline: "Informatique rapide, propre et fiable.",
      rights: "Tous droits réservés.",
      quick: "Liens rapides",
      follow: "Nous suivre",
    },
    whatsappIntro: "Bonjour Hardtek, puis-je avoir plus d'informations sur vos services ?",
    quickQuote: {
      overline: "Devis express",
      title: "Votre devis en 3 clics",
      subtitle:
        "Choisissez votre appareil, dites-nous ce qu'il se passe — on vous recontacte directement sur WhatsApp.",
      step: "Étape",
      q1: "Quel appareil ?",
      q2: "Que se passe-t-il ?",
      back: "Retour",
      ready: "C'est prêt !",
      deviceLabel: "Appareil",
      issueLabel: "Besoin",
      resultHint:
        "Votre message est pré-rempli. Cliquez pour l'envoyer sur WhatsApp — on vous répond rapidement.",
      sendWhatsapp: "Envoyer sur WhatsApp",
      restart: "Recommencer",
      devices: [
        { key: "laptop", label: "PC portable" },
        { key: "desktop", label: "PC fixe" },
        { key: "smartphone", label: "Smartphone" },
        { key: "custom", label: "Autre / Sur mesure" },
      ],
      issues: [
        { key: "slow_virus", label: "Lent / virus" },
        { key: "wont_start", label: "Ne s'allume plus" },
        { key: "screen", label: "Écran cassé" },
        { key: "build_pc", label: "Montage PC" },
        { key: "setup", label: "Configuration" },
        { key: "buy", label: "Achat / conseil" },
        { key: "repair", label: "Autre réparation" },
        { key: "other", label: "Autre" },
      ],
    },
  },

  en: {
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      testimonials: "Reviews",
      contact: "Contact",
      quote: "Get a quote",
    },
    hero: {
      overline: "Hardtek · IT you can trust",
      title1: "Fast and reliable",
      title2: "IT solutions",
      subtitle:
        "Repair, optimization, sales and setup. Hardtek restores your devices to full power — clean, fast, reliable.",
      ctaQuote: "Get a quote",
      ctaContact: "Quick contact",
      statsTitle: "Why Hardtek",
      stats: [
        { k: "24h", v: "Average turnaround" },
        { k: "100%", v: "Transparency" },
        { k: "5★", v: "Client rating" },
      ],
    },
    services: {
      overline: "Our services",
      title: "Everything to keep your devices running smoothly",
      subtitle:
        "A complete offer: diagnosis, repair, setup and sales. New hardware, accessories and tools.",
      repair: {
        label: "Repair & maintenance",
        items: [
          "PC & laptop repair",
          "Virus & malware removal",
          "Performance tuning",
          "System troubleshooting",
        ],
      },
      config: {
        label: "Setup & custom PC build",
        items: [
          "Custom PC build",
          "PC installation & setup",
          "Software & OS configuration",
          "Updates & optimization",
        ],
      },
      sales: {
        label: "Sales",
        items: [
          "Computers & PCs",
          "Smartphones",
          "IT accessories",
          "Tools & hardware",
        ],
      },
      cta: "Discuss my need",
    },
    about: {
      overline: "About Hardtek",
      title: "Make your devices fast, clean and reliable.",
      p1: "Hardtek is an IT workshop based in Switzerland, in Orbe. We work on all computers and smartphones — with a simple promise: clean, fast and transparent service.",
      p2: "Our mission: bring your devices back to life, with no jargon and no hidden costs. A clear diagnosis, a fair quote, careful work.",
      values: [
        { title: "Efficiency", desc: "Quick diagnosis, deadlines respected." },
        { title: "Transparency", desc: "Clear quotes, no hidden fees." },
        { title: "Quality", desc: "Careful work, guaranteed." },
      ],
    },
    testimonials: {
      overline: "Client reviews",
      title: "They trust us",
      items: [
        {
          name: "Sophie M.",
          role: "Orbe, Switzerland",
          quote:
            "My PC was slow and full of viruses. Hardtek cleaned it up in 24h — like new!",
        },
        {
          name: "Julien R.",
          role: "Yverdon",
          quote:
            "Fast service, fair prices, super professional team. Highly recommended.",
        },
        {
          name: "Amélie D.",
          role: "Lausanne",
          quote:
            "I bought a refurbished PC here. Top quality and perfect advice.",
        },
        {
          name: "Marc B.",
          role: "Vallorbe",
          quote:
            "Full workstation setup. Everything works perfectly.",
        },
      ],
    },
    contact: {
      overline: "Contact",
      title: "A problem? A project? Let's talk.",
      subtitle: "Drop us a line — we usually reply within 24h.",
      phone: "Phone",
      email: "Email",
      address: "Address",
      form: {
        name: "Name",
        email: "Email",
        service: "Service needed",
        message: "Your message",
        send: "Send",
        sending: "Sending…",
        success: "Message sent! We'll get back to you soon.",
        error: "Could not send the message. Please try again.",
        selectService: "Select a service",
        services: [
          "PC Repair",
          "Custom PC build",
          "Virus removal",
          "Optimization",
          "Setup",
          "Purchase / Sale",
          "Other",
        ],
      },
    },
    footer: {
      tagline: "Fast, clean and reliable IT.",
      rights: "All rights reserved.",
      quick: "Quick links",
      follow: "Follow us",
    },
    whatsappIntro: "Hello Hardtek, could I have more information about your services?",
    quickQuote: {
      overline: "Express quote",
      title: "Your quote in 3 clicks",
      subtitle:
        "Pick your device, tell us what's happening — we get back to you directly on WhatsApp.",
      step: "Step",
      q1: "Which device?",
      q2: "What's happening?",
      back: "Back",
      ready: "All set!",
      deviceLabel: "Device",
      issueLabel: "Need",
      resultHint:
        "Your message is pre-filled. Tap to send it on WhatsApp — we answer quickly.",
      sendWhatsapp: "Send on WhatsApp",
      restart: "Start over",
      devices: [
        { key: "laptop", label: "Laptop" },
        { key: "desktop", label: "Desktop PC" },
        { key: "smartphone", label: "Smartphone" },
        { key: "custom", label: "Other / Custom" },
      ],
      issues: [
        { key: "slow_virus", label: "Slow / virus" },
        { key: "wont_start", label: "Won't turn on" },
        { key: "screen", label: "Broken screen" },
        { key: "build_pc", label: "Custom PC build" },
        { key: "setup", label: "Setup" },
        { key: "buy", label: "Buying / advice" },
        { key: "repair", label: "Other repair" },
        { key: "other", label: "Other" },
      ],
    },
  },

  pt: {
    nav: {
      home: "Início",
      services: "Serviços",
      about: "Sobre",
      testimonials: "Avaliações",
      contact: "Contato",
      quote: "Pedir orçamento",
    },
    hero: {
      overline: "Hardtek · Informática de confiança",
      title1: "Soluções de TI",
      title2: "rápidas e confiáveis",
      subtitle:
        "Reparo, otimização, venda e configuração. A Hardtek devolve toda a potência aos seus aparelhos — limpo, rápido e confiável.",
      ctaQuote: "Pedir orçamento",
      ctaContact: "Contato rápido",
      statsTitle: "Por que Hardtek",
      stats: [
        { k: "24h", v: "Prazo médio" },
        { k: "100%", v: "Transparência" },
        { k: "5★", v: "Nota dos clientes" },
      ],
    },
    services: {
      overline: "Nossos serviços",
      title: "Tudo para manter seus aparelhos no topo",
      subtitle:
        "Oferta completa: diagnóstico, reparo, configuração e venda. Equipamentos novos, acessórios e ferramentas.",
      repair: {
        label: "Reparo & manutenção",
        items: [
          "Reparo de PCs e notebooks",
          "Remoção de vírus e malware",
          "Otimização de desempenho",
          "Resolução de problemas de sistema",
        ],
      },
      config: {
        label: "Configuração & montagem",
        items: [
          "Montagem de PC personalizado",
          "Instalação e configuração de PC",
          "Configuração de softwares e sistemas",
          "Atualização e otimização",
        ],
      },
      sales: {
        label: "Venda",
        items: [
          "Computadores e PCs",
          "Smartphones",
          "Acessórios de informática",
          "Ferramentas e materiais",
        ],
      },
      cta: "Falar sobre meu caso",
    },
    about: {
      overline: "Sobre a Hardtek",
      title: "Deixar seus aparelhos rápidos, limpos e confiáveis.",
      p1: "A Hardtek é uma oficina de informática na Suíça, em Orbe. Atuamos em todos os computadores e smartphones — com uma promessa simples: serviço limpo, rápido e transparente.",
      p2: "Nossa missão: dar vida nova aos seus aparelhos, sem jargão e sem custos escondidos. Diagnóstico claro, orçamento honesto, trabalho cuidadoso.",
      values: [
        { title: "Eficiência", desc: "Diagnóstico rápido, prazos cumpridos." },
        { title: "Transparência", desc: "Orçamento claro, sem taxas ocultas." },
        { title: "Qualidade", desc: "Trabalho caprichado, garantido." },
      ],
    },
    testimonials: {
      overline: "Avaliações",
      title: "Eles confiam em nós",
      items: [
        {
          name: "Sophie M.",
          role: "Orbe, Suíça",
          quote:
            "Meu PC estava lento e cheio de vírus. A Hardtek limpou tudo em 24h — como novo!",
        },
        {
          name: "Julien R.",
          role: "Yverdon",
          quote:
            "Serviço rápido, preço justo e equipe super profissional. Recomendo!",
        },
        {
          name: "Amélie D.",
          role: "Lausanne",
          quote:
            "Comprei um PC recondicionado com eles. Qualidade excelente e ótimos conselhos.",
        },
        {
          name: "Marc B.",
          role: "Vallorbe",
          quote:
            "Configuração completa do meu workstation. Tudo funciona perfeitamente.",
        },
      ],
    },
    contact: {
      overline: "Contato",
      title: "Um problema? Um projeto? Vamos conversar.",
      subtitle: "Escreva para nós — respondemos normalmente em até 24h.",
      phone: "Telefone",
      email: "Email",
      address: "Endereço",
      form: {
        name: "Nome",
        email: "Email",
        service: "Serviço desejado",
        message: "Sua mensagem",
        send: "Enviar",
        sending: "Enviando…",
        success: "Mensagem enviada! Retornaremos em breve.",
        error: "Não foi possível enviar. Tente novamente.",
        selectService: "Selecione um serviço",
        services: [
          "Reparo de PC",
          "Montagem de PC personalizado",
          "Remoção de vírus",
          "Otimização",
          "Configuração",
          "Compra / Venda",
          "Outro",
        ],
      },
    },
    footer: {
      tagline: "Informática rápida, limpa e confiável.",
      rights: "Todos os direitos reservados.",
      quick: "Links rápidos",
      follow: "Siga-nos",
    },
    whatsappIntro: "Olá Hardtek, poderia ter mais informações sobre os seus serviços?",
    quickQuote: {
      overline: "Orçamento rápido",
      title: "Seu orçamento em 3 cliques",
      subtitle:
        "Escolha seu aparelho, nos diga o que está acontecendo — retornamos direto no WhatsApp.",
      step: "Etapa",
      q1: "Qual aparelho?",
      q2: "O que está acontecendo?",
      back: "Voltar",
      ready: "Pronto!",
      deviceLabel: "Aparelho",
      issueLabel: "Necessidade",
      resultHint:
        "Sua mensagem está pronta. Toque para enviar pelo WhatsApp — respondemos rapidinho.",
      sendWhatsapp: "Enviar no WhatsApp",
      restart: "Recomeçar",
      devices: [
        { key: "laptop", label: "Notebook" },
        { key: "desktop", label: "PC de mesa" },
        { key: "smartphone", label: "Smartphone" },
        { key: "custom", label: "Outro / Sob medida" },
      ],
      issues: [
        { key: "slow_virus", label: "Lento / vírus" },
        { key: "wont_start", label: "Não liga" },
        { key: "screen", label: "Tela quebrada" },
        { key: "build_pc", label: "Montagem de PC" },
        { key: "setup", label: "Configuração" },
        { key: "buy", label: "Compra / conselho" },
        { key: "repair", label: "Outro reparo" },
        { key: "other", label: "Outro" },
      ],
    },
  },
};

export interface TranslationType {
  nav: {
    home: string;
    services: string;
    about: string;
    testimonials: string;
    contact: string;
    quote: string;
  };
  hero: {
    overline: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaQuote: string;
    ctaContact: string;
    statsTitle: string;
    stats: { k: string; v: string }[];
  };
  services: {
    overline: string;
    title: string;
    subtitle: string;
    repair: { label: string; items: string[] };
    config: { label: string; items: string[] };
    sales: { label: string; items: string[] };
    cta: string;
  };
  about: {
    overline: string;
    title: string;
    p1: string;
    p2: string;
    values: { title: string; desc: string }[];
  };
  testimonials: {
    overline: string;
    title: string;
    items: { name: string; role: string; quote: string }[];
  };
  contact: {
    overline: string;
    title: string;
    subtitle: string;
    phone: string;
    email: string;
    address: string;
    form: {
      name: string;
      email: string;
      service: string;
      message: string;
      send: string;
      sending: string;
      success: string;
      error: string;
      selectService: string;
      services: string[];
    };
  };
  footer: {
    tagline: string;
    rights: string;
    quick: string;
    follow: string;
  };
  whatsappIntro: string;
  quickQuote: {
    overline: string;
    title: string;
    subtitle: string;
    step: string;
    q1: string;
    q2: string;
    back: string;
    ready: string;
    deviceLabel: string;
    issueLabel: string;
    resultHint: string;
    sendWhatsapp: string;
    restart: string;
    devices: { key: string; label: string }[];
    issues: { key: string; label: string }[];
  };
}

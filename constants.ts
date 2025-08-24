import { SocialLink, Tab, EventCardData, AccordionItemData, GalleryImage, Product, MusicRelease, LiveVideo } from './types';

export const socialLinks: SocialLink[] = [
    { href: "https://www.instagram.com/casadafelicidaderv/", icon: "fab fa-instagram", hoverColor: "hover:text-pink-500", label: "Instagram da Casa da Felicidade" },
    { href: "https://wa.me/5571981257650?text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20Casa%20da%20Felicidade!", icon: "fab fa-whatsapp", hoverColor: "hover:text-green-500", label: "WhatsApp da Casa da Felicidade" },
    { href: "https://www.facebook.com/people/Casa-da-Felicidade-Show-Bar/100063470801701/", icon: "fab fa-facebook", hoverColor: "hover:text-blue-500", label: "Facebook da Casa da Felicidade" },
    { href: "https://www.youtube.com/@casadafelicidadeofc", icon: "fab fa-youtube", hoverColor: "hover:text-red-600", label: "YouTube da Casa da Felicidade" },
];

export const tabs: Tab[] = [
    { id: 'about', label: 'Bio' },
    { id: 'events', label: 'Eventos' },
    { id: 'contact', label: 'Contato' },
];

export const eventCards: EventCardData[] = [
    { 
        id: 1, 
        imageUrl: 'https://i.postimg.cc/T3vrYYDY/Imagem-do-Whats-App-de-2025-08-18-s-14-12-34-084dd160.jpg', 
        alt: 'Casal dançando forró animadamente em uma festa', 
        title: 'Forró Pé de Serra ao Vivo', 
        date: 'TODA SEXTA', 
        description: 'Venha dançar ao som contagiante do melhor forró tradicional com nossa banda residente.', 
        ticketUrl: 'https://www.sympla.com.br/' 
    },
    { 
        id: 2, 
        imageUrl: 'https://i.postimg.cc/25zhhcGs/Imagem-do-Whats-App-de-2025-08-18-s-14-13-12-908b4bf2.jpg', 
        alt: 'Músicos tocando instrumentos de samba em uma roda', 
        title: 'Samba de Roda da Bahia', 
        date: 'TODO SÁBADO', 
        description: 'Curta uma autêntica roda de samba com petiscos deliciosos e cerveja gelada.', 
        ticketUrl: 'https://www.sympla.com.br/' 
    },
    { 
        id: 3, 
        imageUrl: 'https://i.postimg.cc/HxnMPrf3/Imagem-do-Whats-App-de-2025-08-04-s-20-07-31-a2e79053.jpg', 
        alt: 'Saxofonista tocando em um palco com luzes azuis', 
        title: 'Noite de Jazz & Blues', 
        date: 'ÚLTIMA QUINTA DO MÊS', 
        description: 'Uma noite sofisticada com clássicos do jazz e blues para relaxar e apreciar boa música.', 
        ticketUrl: 'https://www.sympla.com.br/' 
    },
    { 
        id: 4, 
        imageUrl: 'https://i.postimg.cc/sXLWFVzz/Imagem-do-Whats-App-de-2025-08-18-s-14-15-36-8593109e.jpg', 
        alt: 'Banda de rock se apresentando em um show com luzes vermelhas', 
        title: 'Especial Rock Clássico', 
        date: 'PRIMEIRO DOMINGO DO MÊS', 
        description: 'Relembre os maiores sucessos do rock com as melhores bandas cover da cidade.', 
        ticketUrl: 'https://www.sympla.com.br/' 
    }
];

export const accordionData: AccordionItemData[] = [
  {
    id: 'compra-online',
    question: 'Como comprar ingressos online?',
    answer: 'Os ingressos estão disponíveis por meio dos links divulgados em nosso site oficial e nos stories do nosso perfil no Instagram. As vendas antecipadas se encerram 2 horas antes do início do evento. Após esse período, caso ainda haja disponibilidade, os ingressos poderão ser adquiridos diretamente na portaria. Após a compra, o nome do comprador é automaticamente incluído na lista de confirmados.',
  },
  {
    id: 'cancelamento',
    question: 'Qual é a política de cancelamento?',
    answer: 'O cancelamento pode ser solicitado com até 1 dia de antecedência da data do evento. O reembolso será realizado no valor do ingresso, descontando-se apenas a taxa de serviço da plataforma de vendas.',
  },
  {
    id: 'transferencia',
    question: 'O ingresso é nominal? Posso transferi-lo?',
    answer: 'Sim, os ingressos são nominais e transferíveis. Se a compra foi feita via Sympla, você pode utilizar o próprio sistema da plataforma para transferir a titularidade. Se o ingresso foi adquirido por outra plataforma, entre em contato conosco para realizarmos a transferência manualmente.',
  },
  {
    id: 'estacionamento',
    question: 'Existe estacionamento no local?',
    answer: 'Não possuímos estacionamento próprio. No entanto, há vagas disponíveis nas ruas próximas ao local da casa.',
  },
  {
    id: 'classificacao-etaria',
    question: 'Qual é a classificação etária dos eventos?',
    answer: 'A maioria dos eventos possui classificação indicativa de 18 anos. Menores de idade só poderão entrar acompanhados de um responsável legal. Alguns eventos podem ter classificação etária aberta — nesses casos, recomendamos entrar em contato com a nossa equipe para confirmar as condições específicas.',
  },
];

export const galleryImages: GalleryImage[] = [
    { id: 1, src: 'https://i.postimg.cc/qRtPfrzf/f50fecee-original.jpg', alt: 'Vista da Casa da Felicidade com pessoas' },
    { id: 2, src: 'https://i.postimg.cc/vTs3Pwnt/d76bdb66-original.jpg', alt: 'Pessoas dançando e se divertindo na festa' },
    { id: 3, src: 'https://i.postimg.cc/pLpYJL7t/5e13cf03-original.jpg', alt: 'Cantor se apresentando no palco' },
    { id: 4, src: 'https://i.postimg.cc/Pq161qp5/f155eee1-original.jpg', alt: 'Show com banda no palco da Casa da Felicidade' },
    { id: 5, src: 'https://i.postimg.cc/nLmWTk5Z/4a9846bd-original.jpg', alt: 'Ambiente interno da Casa da Felicidade' },
    { id: 6, src: 'https://i.postimg.cc/9MncT1q2/97511815-original.jpg', alt: 'Público animado durante o show' },
    { id: 7, src: 'https://i.postimg.cc/mrSDcQwZ/33f90e91-original.jpg', alt: 'Apresentação de dança no evento' },
    { id: 8, src: 'https://i.postimg.cc/LXT1Mc7T/9631b16d-original.jpg', alt: 'Mesa com drinks e petiscos' },
];

export const products: Product[] = [];

export const musicReleases: MusicRelease[] = [];

export const liveVideos: LiveVideo[] = [];
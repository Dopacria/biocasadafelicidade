
export interface SocialLink {
    href: string;
    icon: string;
    hoverColor: string;
    label: string;
}

export interface Tab {
    id: string;
    label: string;
}

export interface EventCardData {
    id: number;
    imageUrl: string;
    alt: string;
    title: string;
    date: string;
    description: string;
    ticketUrl: string;
}

export interface AccordionItemData {
    id: string;
    question: string;
    answer: string;
    buttonText?: string;
    buttonLink?: string;
}

export interface GalleryImage {
    id: number;
    src: string;
    alt: string;
}

export interface ProductTag {
    text: string;
    bgColor: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    alt: string;
    buyUrl: string;
    tag?: ProductTag;
}

export interface MusicRelease {
    spotifyEmbedUrl: string;
}

export interface LiveVideo {
    youtubeEmbedUrl: string;
    title: string;
    description: string;
}

export interface ServiceCardData {
    imageUrl: string;
    alt: string;
    title: string;
    description: string;
    buttonLink: string;
    buttonText: string;
}

export interface DrinkSuggestion {
    name: string;
    description: string;
}

export enum Language {
    EN = 'EN',
    KO = 'KO',
}

export enum Theme {
    LIGHT = 'light',
    DARK = 'dark',
}

// Fix: Define translation keys explicitly to break the circular dependency with constants.ts.
export type TranslationKey =
    | 'title'
    | 'subtitle'
    | 'canvasTitle'
    | 'canvasSubtitle'
    | 'resultTitle'
    | 'resultSubtitle'
    | 'promptPlaceholder'
    | 'transformButton'
    | 'transformingButton'
    | 'pen'
    | 'brushSize'
    | 'color'
    | 'clear'
    | 'download'
    | 'loadingMessage'
    | 'errorTransform'
    | 'errorNoSketchOrPrompt';

export type LanguageTranslations = {
    [key in TranslationKey]: string;
};

export type Translations = {
    [key in Language]: LanguageTranslations;
};

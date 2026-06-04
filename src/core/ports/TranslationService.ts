export interface TranslationService {
  translateToPortuguese(englishPhrase: string): Promise<string>;
}

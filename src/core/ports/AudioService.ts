export interface AudioService {
  synthesizePortuguese(text: string): Promise<string | undefined>;
}

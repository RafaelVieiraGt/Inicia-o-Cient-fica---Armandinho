
export class SpeakerService {
    private voice: SpeechSynthesisVoice | null = null;

    constructor() {
        speechSynthesis.onvoiceschanged = () => {
            const voices = speechSynthesis.getVoices();
            this.voice = voices.find(v => v.name === "Microsoft Maria - Portuguese (Brazil)") || null;
        };

        const voices = speechSynthesis.getVoices();
        if (voices.length > 0) {
            this.voice = voices.find(v => v.name === "Microsoft Maria - Portuguese (Brazil)") || null;
        }
    }

    speak(text: string): void {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "pt-BR";
        utterance.rate = 0.9;

        if (this.voice) {
            utterance.voice = this.voice;
        }

        speechSynthesis.cancel(); // limpa qualquer fala pendente
        speechSynthesis.speak(utterance);
    }
}
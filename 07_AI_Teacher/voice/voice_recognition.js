// VOICE RECOGNITION FOR KIDS
// بچوں کے لیے بول کر بات کرنے کا نظام

class VoiceRecognitionSystem {
    constructor() {
        console.log("🎤 Voice Recognition System Initializing...");
        
        this.recognition = null;
        this.isListening = false;
        this.language = 'en-US';
        this.onResultCallback = null;
        this.onErrorCallback = null;
        
        this.initSpeechRecognition();
    }
    
    initSpeechRecognition() {
        // براؤزر سپورٹ چیک کریں
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            console.error("❌ Speech Recognition not supported in this browser");
            return false;
        }
        
        this.recognition = new SpeechRecognition();
        
        // ترتیبات
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.maxAlternatives = 1;
        this.recognition.lang = this.language;
        
        // ایونٹس
        this.recognition.onstart = () => {
            console.log("🎤 Listening started...");
            this.isListening = true;
        };
        
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            console.log("✅ Heard:", transcript);
            
            if (this.onResultCallback) {
                this.onResultCallback(transcript);
            }
        };
        
        this.recognition.onerror = (event) => {
            console.error("❌ Recognition error:", event.error);
            this.isListening = false;
            
            if (this.onErrorCallback) {
                this.onErrorCallback(event.error);
            }
        };
        
        this.recognition.onend = () => {
            console.log("⏹️ Listening stopped");
            this.isListening = false;
        };
        
        console.log("✅ Voice Recognition Ready");
        return true;
    }
    
    // سننا شروع کریں
    startListening(callback, errorCallback) {
        if (!this.recognition) {
            console.error("Recognition not initialized");
            return false;
        }
        
        this.onResultCallback = callback;
        this.onErrorCallback = errorCallback;
        
        try {
            this.recognition.start();
            return true;
        } catch (error) {
            console.error("Cannot start listening:", error);
            return false;
        }
    }
    
    // سننا بند کریں
    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.isListening = false;
        }
    }
    
    // زبان تبدیل کریں
    setLanguage(lang) {
        const languages = {
            'english': 'en-US',
            'urdu': 'ur-PK',
            'urdu_roman': 'en-US' // Urdu in Roman script
        };
        
        if (languages[lang] && this.recognition) {
            this.language = languages[lang];
            this.recognition.lang = this.language;
            console.log(`🌐 Language set to: ${lang}`);
            return true;
        }
        
        return false;
    }
    
    // بچوں کے لیے مخصوص الفاظ
    kidsVocabulary = {
        english: [
            "hello", "hi", "yes", "no", "okay", "apple", "ball", "cat", "dog",
            "a", "b", "c", "one", "two", "three", "red", "blue", "green",
            "teacher", "play", "game", "song", "picture", "again", "please"
        ],
        urdu: [
            "ہیلو", "ہاں", "نہیں", "ٹھیک", "سیب", "گیند", "بلی", "کتا",
            "الف", "ب", "پ", "ایک", "دو", "تین", "سرخ", "نیلا", "سبز",
            "استاد", "کھیل", "گیم", "گانا", "تصویر", "پھر", "براہ کرم"
        ]
    };
    
    // بچے کی بات سمجھیں
    understandKidsSpeech(text, language = 'english') {
        text = text.toLowerCase().trim();
        
        // سادہ الفاظ کی پہچان
        const vocabulary = this.kidsVocabulary[language] || [];
        
        for (let word of vocabulary) {
            if (text.includes(word)) {
                return {
                    understood: true,
                    keyword: word,
                    meaning: this.getWordMeaning(word, language),
                    response: this.generateKidResponse(word, language)
                };
            }
        }
        
        // اگر سمجھ نہ آئے
        return {
            understood: false,
            text: text,
            suggestion: "Can you say it again?"
        };
    }
    
    getWordMeaning(word, language) {
        const meanings = {
            english: {
                "apple": "A red or green fruit",
                "ball": "A round toy to play with",
                "cat": "A small animal that says meow",
                "dog": "A pet animal that barks"
            },
            urdu: {
                "سیب": "ایک سرخ یا سبز پھل",
                "گیند": "گول کھلونا جو اچھالا جاتا ہے",
                "بلی": "چھوٹا جانور جو میاؤں کہتا ہے",
                "کتا": "پالتو جانور جو بھونکتا ہے"
            }
        };
        
        return meanings[language]?.[word] || "I know this word";
    }
    
    generateKidResponse(keyword, language) {
        const responses = {
            english: {
                "apple": "Yes! Apple is a fruit. A for Apple!",
                "ball": "Good! Ball is for playing. B for Ball!",
                "cat": "Meow! Cat is an animal. C for Cat!",
                "hello": "Hello little friend! Ready to learn?",
                "yes": "Great! Let's continue learning!",
                "no": "Okay, we can try something else!"
            },
            urdu: {
                "سیب": "ہاں! سیب ایک پھل ہے۔ الف سیب کے لیے!",
                "گیند": "اچھا! گیند سے کھیلتے ہیں۔ ب گیند کے لیے!",
                "بلی": "میاؤں! بلی ایک جانور ہے۔ پ بلی کے لیے!",
                "ہیلو": "ہیلو چھوٹے دوست! سیکھنے کے لیے تیار ہیں؟"
            }
        };
        
        return responses[language]?.[keyword] || 
               `Good! You said ${keyword}. Let's learn more!`;
    }
    
    // بچے کی بات کا تجزیہ
    analyzeKidsSpeech(text) {
        return {
            text: text,
            length: text.length,
            words: text.split(' ').length,
            isQuestion: text.includes('?') || text.includes('کیا'),
            needsRepeat: text.includes('again') || text.includes('پھر'),
            emotion: this.detectEmotion(text)
        };
    }
    
    detectEmotion(text) {
        text = text.toLowerCase();
        
        if (text.includes('happy') || text.includes('خوش')) return 'happy';
        if (text.includes('sad') || text.includes('اداس')) return 'sad';
        if (text.includes('angry') || text.includes('غصہ')) return 'angry';
        
        return 'neutral';
    }
}

// گلوبل وائس ریکگنیشن
window.VoiceRecognition = new VoiceRecognitionSystem();
console.log("🎤 Voice Recognition System Ready!");
/* ============================================
   KUTABINA - Bilingual Stories Web App
   JavaScript Functionality
   ============================================ */

// ============================================
// STORY DATA
// This is where all our example books are stored
// In a real app, this would come from a database
// ============================================

const stories = [
    {
        id: 1,
        title: "First Day at School",
        icon: "🏫",
        coverBg: "bg-blue",
        language: "arabic",
        languageLabel: "Arabic",
        languageNative: "العربية",
        level: "beginner",
        pages: [
            {
                illustration: "🏫",
                english: "Today is my first day at a new school. I feel nervous but also excited. My mother holds my hand as we walk through the big doors.",
                translation: "اليوم هو أول يوم لي في مدرسة جديدة. أشعر بالتوتر ولكن أيضاً بالحماس. أمي تمسك يدي بينما نمشي عبر الأبواب الكبيرة.",
                vocabulary: [
                    { word: "school", translation: "مدرسة" },
                    { word: "nervous", translation: "متوتر" },
                    { word: "excited", translation: "متحمس" },
                    { word: "mother", translation: "أم" }
                ]
            },
            {
                illustration: "👋",
                english: "A friendly teacher greets us. 'Welcome! My name is Mrs. Johnson,' she says with a warm smile. She shows me to my classroom where other children are playing.",
                translation: "معلمة ودودة تستقبلنا. 'مرحباً! اسمي السيدة جونسون،' تقول بابتسامة دافئة. تريني فصلي حيث يلعب أطفال آخرون.",
                vocabulary: [
                    { word: "teacher", translation: "معلمة" },
                    { word: "welcome", translation: "مرحباً" },
                    { word: "smile", translation: "ابتسامة" },
                    { word: "classroom", translation: "فصل" }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "At the Grocery Store",
        icon: "🛒",
        coverBg: "bg-green",
        language: "urdu",
        languageLabel: "Urdu",
        languageNative: "اردو",
        level: "beginner",
        pages: [
            {
                illustration: "🛒",
                english: "My father and I go to the grocery store every Saturday. The store is big and full of colorful fruits and vegetables. I push the shopping cart.",
                translation: "میں اور میرے والد ہر ہفتے گروسری اسٹور جاتے ہیں۔ اسٹور بڑا ہے اور رنگ برنگے پھلوں اور سبزیوں سے بھرا ہوا ہے۔ میں شاپنگ کارٹ کو دھکیلتا ہوں۔",
                vocabulary: [
                    { word: "father", translation: "والد" },
                    { word: "grocery store", translation: "گروسری اسٹور" },
                    { word: "fruits", translation: "پھل" },
                    { word: "vegetables", translation: "سبزیاں" }
                ]
            },
            {
                illustration: "🍎",
                english: "We buy apples, bread, milk, and rice. I help my father count the money. The cashier is very nice and gives me a sticker.",
                translation: "ہم سیب، روٹی، دودھ اور چاول خریدتے ہیں۔ میں اپنے والد کی پیسے گننے میں مدد کرتا ہوں۔ کیشیئر بہت اچھی ہے اور مجھے ایک اسٹیکر دیتی ہے۔",
                vocabulary: [
                    { word: "apples", translation: "سیب" },
                    { word: "bread", translation: "روٹی" },
                    { word: "milk", translation: "دودھ" },
                    { word: "money", translation: "پیسے" }
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Visiting the Library",
        icon: "📚",
        coverBg: "bg-purple",
        language: "persian",
        languageLabel: "Persian",
        languageNative: "فارسی",
        level: "intermediate",
        pages: [
            {
                illustration: "📚",
                english: "The library is my favorite place in the neighborhood. It has thousands of books on tall shelves. The librarian knows my name because I come here every week.",
                translation: "کتابخانه مکان مورد علاقه من در محله است. هزاران کتاب روی قفسه‌های بلند دارد. کتابدار نام من را می‌داند چون هر هفته اینجا می‌آیم.",
                vocabulary: [
                    { word: "library", translation: "کتابخانه" },
                    { word: "books", translation: "کتاب‌ها" },
                    { word: "shelves", translation: "قفسه‌ها" },
                    { word: "librarian", translation: "کتابدار" }
                ]
            },
            {
                illustration: "📖",
                english: "Today I find a book about space and planets. I sit in a cozy corner and start reading. The pictures of stars and galaxies are beautiful.",
                translation: "امروز کتابی درباره فضا و سیارات پیدا می‌کنم. در گوشه‌ای دنج می‌نشینم و شروع به خواندن می‌کنم. تصاویر ستارگان و کهکشان‌ها زیبا هستند.",
                vocabulary: [
                    { word: "space", translation: "فضا" },
                    { word: "planets", translation: "سیارات" },
                    { word: "stars", translation: "ستارگان" },
                    { word: "reading", translation: "خواندن" }
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Making New Friends",
        icon: "🤝",
        coverBg: "bg-orange",
        language: "arabic",
        languageLabel: "Arabic",
        languageNative: "العربية",
        level: "beginner",
        pages: [
            {
                illustration: "🤝",
                english: "At recess, I sit alone on the bench. A girl with curly hair walks up to me. 'Hi! I'm Sara. Do you want to play with us?' she asks kindly.",
                translation: "في الاستراحة، أجلس وحدي على المقعد. فتاة ذات شعر مجعد تأتي إلي. 'مرحباً! أنا سارة. هل تريد اللعب معنا؟' تسأل بلطف.",
                vocabulary: [
                    { word: "recess", translation: "استراحة" },
                    { word: "bench", translation: "مقعد" },
                    { word: "play", translation: "يلعب" },
                    { word: "kindly", translation: "بلطف" }
                ]
            },
            {
                illustration: "⚽",
                english: "We play soccer together. Sara teaches me the rules. By the end of recess, we are laughing and having fun. I made a new friend today!",
                translation: "نلعب كرة القدم معاً. سارة تعلمني القواعد. بنهاية الاستراحة، نضحك ونستمتع. لقد كونت صديقة جديدة اليوم!",
                vocabulary: [
                    { word: "soccer", translation: "كرة القدم" },
                    { word: "rules", translation: "قواعد" },
                    { word: "laughing", translation: "يضحك" },
                    { word: "friend", translation: "صديق" }
                ]
            }
        ]
    },
    {
        id: 5,
        title: "A Visit to the Doctor",
        icon: "🏥",
        coverBg: "bg-pink",
        language: "urdu",
        languageLabel: "Urdu",
        languageNative: "اردو",
        level: "intermediate",
        pages: [
            {
                illustration: "🏥",
                english: "I have a cold and need to see the doctor. The waiting room has toys and books for children. A nurse calls my name and takes us to a small room.",
                translation: "مجھے زکام ہے اور ڈاکٹر کو دکھانا ہے۔ انتظار کے کمرے میں بچوں کے لیے کھلونے اور کتابیں ہیں۔ ایک نرس میرا نام پکارتی ہے اور ہمیں ایک چھوٹے کمرے میں لے جاتی ہے۔",
                vocabulary: [
                    { word: "cold", translation: "زکام" },
                    { word: "doctor", translation: "ڈاکٹر" },
                    { word: "nurse", translation: "نرس" },
                    { word: "waiting room", translation: "انتظار کا کمرہ" }
                ]
            },
            {
                illustration: "💊",
                english: "Doctor Ahmed checks my throat and listens to my breathing. He is very gentle. He gives me medicine and says I will feel better in a few days.",
                translation: "ڈاکٹر احمد میرا گلا چیک کرتے ہیں اور میری سانس سنتے ہیں۔ وہ بہت نرم مزاج ہیں۔ وہ مجھے دوائی دیتے ہیں اور کہتے ہیں کہ میں چند دنوں میں بہتر محسوس کروں گا۔",
                vocabulary: [
                    { word: "throat", translation: "گلا" },
                    { word: "breathing", translation: "سانس" },
                    { word: "medicine", translation: "دوائی" },
                    { word: "better", translation: "بہتر" }
                ]
            }
        ]
    },
    {
        id: 6,
        title: "Cooking with Grandma",
        icon: "👵",
        coverBg: "bg-yellow",
        language: "persian",
        languageLabel: "Persian",
        languageNative: "فارسی",
        level: "advanced",
        pages: [
            {
                illustration: "👵",
                english: "Every Sunday, I help my grandmother cook traditional food. Today we are making rice with saffron. The kitchen smells wonderful as the spices fill the air.",
                translation: "هر یکشنبه به مادربزرگم کمک می‌کنم غذای سنتی بپزد. امروز برنج با زعفران درست می‌کنیم. آشپزخانه بوی فوق‌العاده‌ای می‌دهد وقتی ادویه‌ها هوا را پر می‌کنند.",
                vocabulary: [
                    { word: "grandmother", translation: "مادربزرگ" },
                    { word: "traditional", translation: "سنتی" },
                    { word: "saffron", translation: "زعفران" },
                    { word: "spices", translation: "ادویه‌ها" }
                ]
            },
            {
                illustration: "🍚",
                english: "Grandma teaches me to stir the pot slowly and carefully. She shares stories from her childhood while we cook. These moments together are precious to me.",
                translation: "مادربزرگ یادم می‌دهد که آهسته و با دقت قابلمه را هم بزنم. او در حین پختن داستان‌هایی از کودکی‌اش تعریف می‌کند. این لحظات با هم برایم ارزشمند است.",
                vocabulary: [
                    { word: "stir", translation: "هم زدن" },
                    { word: "pot", translation: "قابلمه" },
                    { word: "childhood", translation: "کودکی" },
                    { word: "precious", translation: "ارزشمند" }
                ]
            }
        ]
    }
];

// ============================================
// MOBILE NAVIGATION
// Handles the hamburger menu on mobile devices
// ============================================

function initMobileNav() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Animate hamburger to X
            mobileMenuBtn.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
}

// ============================================
// LIBRARY PAGE FUNCTIONALITY
// Renders story cards and handles filtering
// ============================================

function initLibrary() {
    const storyGrid = document.getElementById('story-grid');
    const languageFilter = document.getElementById('language-filter');
    const levelFilter = document.getElementById('level-filter');

    // Only run on library page
    if (!storyGrid) return;

    // Render all stories initially
    renderStories(stories);

    // Add filter event listeners
    if (languageFilter) {
        languageFilter.addEventListener('change', applyFilters);
    }
    if (levelFilter) {
        levelFilter.addEventListener('change', applyFilters);
    }

    function applyFilters() {
        const selectedLanguage = languageFilter.value;
        const selectedLevel = levelFilter.value;

        const filteredStories = stories.filter(story => {
            const languageMatch = selectedLanguage === 'all' || story.language === selectedLanguage;
            const levelMatch = selectedLevel === 'all' || story.level === selectedLevel;
            return languageMatch && levelMatch;
        });

        renderStories(filteredStories);
    }

    function renderStories(storiesToRender) {
        storyGrid.innerHTML = '';

        if (storiesToRender.length === 0) {
            storyGrid.innerHTML = `
                <div class="no-stories">
                    <p>No stories found matching your filters. Try different options!</p>
                </div>
            `;
            return;
        }

        storiesToRender.forEach(story => {
            const card = createStoryCard(story);
            storyGrid.appendChild(card);
        });
    }

    function createStoryCard(story) {
        const card = document.createElement('article');
        card.className = 'story-card';
        card.setAttribute('data-story-id', story.id);

        // Determine level badge color class
        let levelClass = '';
        if (story.level === 'intermediate') levelClass = 'intermediate';
        if (story.level === 'advanced') levelClass = 'advanced';

        card.innerHTML = `
            <div class="story-cover ${story.coverBg}">
                <span class="cover-icon">${story.icon}</span>
            </div>
            <div class="story-info">
                <h3 class="story-title">${story.title}</h3>
                <div class="story-meta">
                    <span class="story-badge badge-language">
                        🌍 ${story.languageLabel}
                    </span>
                    <span class="story-badge badge-level ${levelClass}">
                        ⭐ ${capitalizeFirst(story.level)}
                    </span>
                </div>
            </div>
        `;

        // Add click handler to open story
        card.addEventListener('click', () => {
            // Store selected story in sessionStorage
            sessionStorage.setItem('selectedStoryId', story.id);
            // Navigate to reader page
            window.location.href = 'reader.html';
        });

        return card;
    }
}

// ============================================
// READER PAGE FUNCTIONALITY
// Handles story display, navigation, and audio
// ============================================

function initReader() {
    const storyContent = document.getElementById('story-content');
    
    // Only run on reader page
    if (!storyContent) return;

    // Get the selected story from sessionStorage
    const selectedStoryId = parseInt(sessionStorage.getItem('selectedStoryId'));
    const story = stories.find(s => s.id === selectedStoryId);

    // If no story selected, redirect to library
    if (!story) {
        window.location.href = 'library.html';
        return;
    }

    // State variables
    let currentPage = 0;
    let currentView = 'bilingual'; // 'bilingual' or 'english'
    let isPlaying = false;

    // DOM elements
    const titleEl = document.getElementById('story-title');
    const englishTextEl = document.getElementById('english-text');
    const translationTextEl = document.getElementById('translation-text');
    const translationLabel = document.getElementById('translation-label');
    const translationPanel = document.getElementById('translation-panel');
    const textContainer = document.getElementById('text-container');
    const illustrationEl = document.getElementById('story-illustration');
    const vocabularyList = document.getElementById('vocabulary-list');
    const pageIndicator = document.getElementById('page-indicator');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const audioBtn = document.getElementById('audio-btn');
    const toggleBtns = document.querySelectorAll('.toggle-btn');

    // Modal elements
    const modal = document.getElementById('vocab-modal');
    const modalWord = document.getElementById('modal-word');
    const modalTranslation = document.getElementById('modal-translation');
    const modalClose = document.getElementById('modal-close');
    const modalAudioBtn = document.getElementById('modal-audio-btn');

    // Initialize reader
    titleEl.textContent = story.title;
    translationLabel.textContent = story.languageLabel;

    // Set appropriate font for translation
    if (story.language === 'urdu') {
        translationTextEl.style.fontFamily = "'Noto Nastaliq Urdu', serif";
    }

    renderPage();
    updateNavigationState();
    initViewToggle();
    initAudio();
    initVocabularyModal();

    // Render the current page
    function renderPage() {
        const page = story.pages[currentPage];

        // Update illustration
        const illustrationPlaceholder = illustrationEl.querySelector('.illustration-placeholder');
        if (illustrationPlaceholder) {
            illustrationPlaceholder.querySelector('.illustration-icon').textContent = page.illustration;
        }

        // Update text with vocabulary highlighting
        englishTextEl.innerHTML = highlightVocabulary(page.english, page.vocabulary);
        translationTextEl.textContent = page.translation;

        // Update vocabulary chips
        renderVocabulary(page.vocabulary);

        // Update page indicator
        pageIndicator.textContent = `Page ${currentPage + 1} of ${story.pages.length}`;
    }

    // Highlight vocabulary words in text
    function highlightVocabulary(text, vocabulary) {
        let highlightedText = text;
        vocabulary.forEach(vocab => {
            // Create a regex that matches the word (case-insensitive, whole word)
            const regex = new RegExp(`\\b(${vocab.word})\\b`, 'gi');
            highlightedText = highlightedText.replace(
                regex,
                `<span class="vocab-word" data-word="${vocab.word}" data-translation="${vocab.translation}">$1</span>`
            );
        });
        return highlightedText;
    }

    // Render vocabulary chips
    function renderVocabulary(vocabulary) {
        vocabularyList.innerHTML = '';
        vocabulary.forEach(vocab => {
            const chip = document.createElement('span');
            chip.className = 'vocab-chip';
            chip.innerHTML = `
                <span class="word">${vocab.word}</span>
                <span class="translation">${vocab.translation}</span>
            `;
            chip.addEventListener('click', () => openVocabModal(vocab.word, vocab.translation));
            vocabularyList.appendChild(chip);
        });
    }

    // Update navigation button states
    function updateNavigationState() {
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === story.pages.length - 1;
    }

    // Navigation event listeners
    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            renderPage();
            updateNavigationState();
            stopAudio();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < story.pages.length - 1) {
            currentPage++;
            renderPage();
            updateNavigationState();
            stopAudio();
        }
    });

    // View toggle (bilingual/english only)
    function initViewToggle() {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentView = btn.dataset.view;

                if (currentView === 'english') {
                    textContainer.classList.add('english-only');
                } else {
                    textContainer.classList.remove('english-only');
                }
            });
        });
    }

    // Audio functionality (using Web Speech API as placeholder)
    function initAudio() {
        audioBtn.addEventListener('click', () => {
            if (isPlaying) {
                stopAudio();
            } else {
                playAudio();
            }
        });
    }

    function playAudio() {
        // Check if browser supports speech synthesis
        if ('speechSynthesis' in window) {
            const page = story.pages[currentPage];
            const utterance = new SpeechSynthesisUtterance(page.english);
            utterance.rate = 0.8; // Slower rate for learners
            utterance.pitch = 1;

            utterance.onstart = () => {
                isPlaying = true;
                audioBtn.classList.add('playing');
                audioBtn.querySelector('.btn-text').textContent = 'Playing...';
            };

            utterance.onend = () => {
                stopAudio();
            };

            window.speechSynthesis.speak(utterance);
        } else {
            alert('Sorry, your browser does not support audio playback. Try using Chrome or Safari.');
        }
    }

    function stopAudio() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        isPlaying = false;
        audioBtn.classList.remove('playing');
        audioBtn.querySelector('.btn-text').textContent = 'Play Audio';
    }

    // Vocabulary modal
    function initVocabularyModal() {
        // Click on vocab words in text
        englishTextEl.addEventListener('click', (e) => {
            if (e.target.classList.contains('vocab-word')) {
                const word = e.target.dataset.word;
                const translation = e.target.dataset.translation;
                openVocabModal(word, translation);
            }
        });

        // Close modal
        modalClose.addEventListener('click', closeVocabModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeVocabModal();
            }
        });

        // Modal audio button
        modalAudioBtn.addEventListener('click', () => {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(modalWord.textContent);
                utterance.rate = 0.7;
                window.speechSynthesis.speak(utterance);
            }
        });
    }

    function openVocabModal(word, translation) {
        modalWord.textContent = word;
        modalTranslation.textContent = translation;
        modal.classList.add('active');
    }

    function closeVocabModal() {
        modal.classList.remove('active');
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
            prevBtn.click();
        } else if (e.key === 'ArrowRight' && !nextBtn.disabled) {
            nextBtn.click();
        } else if (e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            audioBtn.click();
        } else if (e.key === 'Escape') {
            closeVocabModal();
        }
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initLibrary();
    initReader();
});

const quizQuestions = [
    {
        id: 1,
        question: 'كيف تفضل شرب قهوتك في الصباح؟',
        options: [
            { text: 'قهوة خفيفة ومنعشة لبداية يوم نشيط', value: 'light', points: { intensity: 0, acidity: 2, body: 0 } },
            { text: 'قهوة متوازنة مع لمسة حلوة', value: 'balanced', points: { intensity: 1, acidity: 1, body: 1 } },
            { text: 'قهوة قوية تمنحني طاقة فورية', value: 'strong', points: { intensity: 2, acidity: 0, body: 2 } },
            { text: 'قهوة ناعمة بالحليب', value: 'mild', points: { intensity: 0, acidity: 0, body: 2 } }
        ]
    },
    {
        id: 2,
        question: 'ما هي درجة الحموضة المفضلة لديك في القهوة؟',
        options: [
            { text: 'حموضة عالية ومنعشة كالحمضيات', value: 'high-acid', points: { intensity: 0, acidity: 2, body: 0 } },
            { text: 'حموضة متوسطة ومتوازنة', value: 'medium-acid', points: { intensity: 1, acidity: 1, body: 1 } },
            { text: 'حموضة منخفضة وناعمة', value: 'low-acid', points: { intensity: 1, acidity: 0, body: 2 } },
            { text: 'بدون حموضة تقريباً', value: 'no-acid', points: { intensity: 2, acidity: 0, body: 2 } }
        ]
    },
    {
        id: 3,
        question: 'أي من هذه النكهات تفضل في قهوتك؟',
        options: [
            { text: 'نكهات زهرية وفواكه استوائية', value: 'floral-fruity', flavors: ['زهري', 'فواكه استوائية', 'حمضيات'] },
            { text: 'شوكولاتة وكراميل', value: 'chocolate-caramel', flavors: ['شوكولاتة', 'كراميل', 'مكسرات'] },
            { text: 'توابل وأعشاب ترابية', value: 'spicy-earthy', flavors: ['توابل', 'ترابية', 'أعشاب'] },
            { text: 'مكسرات وعسل ناعم', value: 'nutty-honey', flavors: ['مكسرات', 'عسل', 'كريمة'] }
        ]
    },
    {
        id: 4,
        question: 'ما هو القوام المفضل لقهوتك؟',
        options: [
            { text: 'خفيف وشبيه بالشاي', value: 'light-body', points: { intensity: 0, acidity: 1, body: 0 } },
            { text: 'متوسط وسلس', value: 'medium-body', points: { intensity: 1, acidity: 1, body: 1 } },
            { text: 'كريمي وثقيل', value: 'full-body', points: { intensity: 2, acidity: 0, body: 2 } },
            { text: 'كثيف جداً وغني', value: 'heavy-body', points: { intensity: 2, acidity: 0, body: 2 } }
        ]
    },
    {
        id: 5,
        question: 'متى تفضل شرب القهوة عادة؟',
        options: [
            { text: 'في الصباح الباكر', value: 'morning', time: 'morning' },
            { text: 'في منتصف النهار', value: 'afternoon', time: 'afternoon' },
            { text: 'في المساء بعد العشاء', value: 'evening', time: 'evening' },
            { text: 'في أي وقت', value: 'anytime', time: 'anytime' }
        ]
    },
    {
        id: 6,
        question: 'كيف تفضل تحضير قهوتك؟',
        options: [
            { text: 'إسبريسو أو قهوة بالحليب', value: 'espresso', brewing: 'espresso' },
            { text: 'قهوة مفلترة أو تقطير يدوي', value: 'filter', brewing: 'filter' },
            { text: 'فرنش بريس', value: 'french-press', brewing: 'french-press' },
            { text: 'قهوة عربية أو تركية', value: 'traditional', brewing: 'traditional' }
        ]
    },
    {
        id: 7,
        question: 'ما هي قوة النكهة التي تفضلها؟',
        options: [
            { text: 'خفيفة ورقيقة', value: 'light', points: { intensity: 0, acidity: 1, body: 0 } },
            { text: 'متوسطة ومتوازنة', value: 'medium', points: { intensity: 1, acidity: 1, body: 1 } },
            { text: 'قوية وجريئة', value: 'strong', points: { intensity: 2, acidity: 0, body: 2 } },
            { text: 'شديدة القوة', value: 'very-strong', points: { intensity: 2, acidity: 0, body: 2 } }
        ]
    },
    {
        id: 8,
        question: 'هل تفضل إضافة الحليب أو السكر؟',
        options: [
            { text: 'لا، أفضلها سوداء دائماً', value: 'black', preference: 'black' },
            { text: 'أحياناً مع القليل من الحليب', value: 'some-milk', preference: 'some-milk' },
            { text: 'دائماً مع الحليب', value: 'with-milk', preference: 'with-milk' },
            { text: 'مع الحليب والسكر', value: 'milk-sugar', preference: 'milk-sugar' }
        ]
    }
];
const englishCore = [
  'be|have|do|go|come|look|see|listen|hear|speak|tell|ask|answer|know|understand|learn|teach|read|write|eat|drink|sleep|wake up|get up|walk|run|sit|stand|wait|work|rest|play|sing|dance|laugh|cry|love|dislike|want|choose|buy|sell|pay|give|take|receive|send|bring|take along|put|open|close|begin|finish|use|look for|find|lose|forget|remember|think|believe|hope|plan|decide|try|help|call|meet|visit|travel|return|enter|leave|arrive|put on|change|wash|wipe|cut|cook|bake|taste|smell|swim|drive|fly|jump|climb|fall|push|pull|throw|grab|build|repair|draw|take a photo|save|figure out',
  'person|home|water|friend|book|time|family|father|mother|child|brother|sister|name|school|teacher|student|language|word|sentence|question|answer|work|money|shop|market|price|food|cooked rice|bread|meat|fish|egg|milk|coffee|tea|apple|vegetables|salt|sugar|cup|plate|desk|chair|bed|room|door|window|key|mobile phone|computer|photo|letter|paper|pen|bag|clothes|shoe|hand|foot|head|eye|ear|mouth|doctor|hospital|medicine|city|country|street|road|car|bus|train|airplane|airport|station|ticket|map|park|sea|mountain|river|tree|flower|dog|cat|bird|sun|moon|rain|snow|wind|day|night|morning|hour|minute|month|year|season',
  'big|small|good|bad|new|old|young|elderly|long|short|high|low|wide|narrow|thick|thin|heavy|light|fast|slow|hot|cold|warm|cool|dry|damp|clean|dirty|full|empty|soft|hard|sweet|sour|bitter|salty|spicy|delicious|fresh|expensive|cheap|easy|difficult|simple|complicated|important|necessary|useful|possible|impossible|correct|wrong|same|different|ordinary|special|quiet|noisy|bright|dark|red|blue|green|yellow|black|white|gray|round|square|straight|curved|deep|shallow|near|far|early|late|happy|sad|angry|nervous|calm|tired|busy|free|healthy|sick|strong|weak|beautiful|cute|kind|polite|honest|brave|careful|safe|dangerous|interesting|boring'
].map(group => group.split('|'));
const englishNouns = [
  'banana|orange|grape|strawberry|watermelon|pear|peach|mango|pineapple|lemon|cherry|kiwi fruit|blueberry|pomegranate|date',
  'tomato|potato|carrot|onion|garlic|cucumber|cabbage|lettuce|spinach|eggplant|broccoli|pumpkin|corn|bell pepper|daikon',
  'nurse|engineer|programmer|cook|driver|police officer|firefighter|lawyer|journalist|designer|translator|dentist|pharmacist|farmer|accountant|photographer|pilot|electrician'
].map(group => group.split('|')).flat();
const englishPhrases = 'Hello|Good morning|Good evening|Goodbye|See you later|How are you?|I’m fine, thanks.|Please|Thank you|You’re welcome|Excuse me|I’m sorry|Of course|No problem|It’s okay, don’t worry.|Got it.|I didn’t understand.|Could you say that again?|Please speak more slowly.|One moment, please.|What does this mean?|Can you help me?|Do you speak English?|Where’s the restroom?|How much is this?|This one, please.|A glass of water, please.|The bill, please.|I don’t know.|Take care.'.split('|');
const englishMeanings = [
  null,'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '),
  englishCore[0],[...englishCore[1],...englishNouns],englishCore[2],null,null,englishPhrases
];
const englishLanguages = ['Arabic','Russian','Japanese','Spanish'];
const englishCategories = ['Numbers','Days of the week','Verbs','Nouns','Adjectives','Alphabet','Grammar','Everyday phrases'];
const englishThemes = ['All','Fruit','Vegetables','Jobs'];
const englishVocabularyNotes = [
  ['These are standalone forms. Gender and grammar may change the form before a noun.','These are the basic standalone forms.','These are common standalone readings, such as よん for 四 and なな for 七.','These are standalone forms, such as cien for 100.'],
  ['Monday through Sunday.'],
  ['Modern Standard Arabic verbs are listed in the third-person masculine singular past form.','Most verbs are listed as imperfective infinitives.','Verbs are shown in their plain dictionary form.','Most verbs are infinitives, including common reflexive verbs.'],
  ['Common dictionary forms.'],
  ['Most adjectives are masculine singular.','Most adjectives are masculine singular nominative.','Includes い-adjectives, な-adjectives, and common descriptive phrases.','Adjectives with gendered forms generally use the masculine singular.']
];
const englishPhraseNotes = [
  'Mainly Modern Standard Arabic. Everyday conversations often use regional dialects, so wording can vary.',
  'Includes polite and informal phrases. Use «Конечно» to agree to a request and «Не за что» after thanks. A man says «Я не понял» and a woman says «Я не поняла».',
  'Mostly polite forms. 大丈夫ですよ can reassure someone, and またね is suited to people you know.',
  'Use “Por supuesto” to say yes or agree to a request, and “No pasa nada” to reassure someone or respond to a minor apology.'
];
const englishAlphabetNotes = [
  'The 28 letters of Modern Standard Arabic, written from right to left. The table shows isolated forms, which can change when joined. Audio reads the letter names.',
  'The 33 Cyrillic letters used in Russian. Audio reads the letter names. Ъ and ь have no sound of their own.',
  'The 46 basic kana. Each pair shows hiragana and katakana, with audio for the corresponding sound.',
  'The 27 letters of Spanish. Audio reads the letter names. Pronunciation within words can vary by region and position.'
];
const englishGrammar = [
  {
    note:'Modern Standard Arabic. Compare common person and tense forms of the same verb. Dual forms and some plural forms are omitted.',
    headings:['Person','Past','Present'],
    labels:['I','You (masc.)','You (fem.)','He','She','We','You (masc. or mixed plural)','They (masc. or mixed plural)'],
    examples:[['What are you doing? (To a man.)','مَاذَا means “what.”'],['I’ll do that tomorrow.','Adding سَـ before the present-tense verb can express the future.']]
  },
  {
    note:'де́лать is imperfective and commonly describes an ongoing or repeated action. Past forms vary with gender and number.',
    headings:['Person','Present','Past'],
    labels:['I','You (informal)','He','She','It (neuter)','We','You (plural or polite)','They'],
    examples:[['What are you doing?','ты is the informal singular “you.”'],['I’ve already finished the assignment. (Said by a man.)','The perfective сде́лать emphasizes the completed result.']]
  },
  {
    note:'Japanese verbs generally do not change with person. Compare plain and polite forms of する. The non-past can describe habits or future events.',
    headings:['Use','Plain form','Polite form'],
    labels:['Non-past affirmative','Non-past negative','Past affirmative','Past negative','Ongoing action'],
    examples:[['I do my homework.','を marks the object of the action.'],['What are you doing right now?','Here, ています marks an ongoing action, and か marks a question.']]
  },
  {
    note:'hacer has some irregular forms. Compare the present indicative and the preterite. vosotros is used mainly in Spain.',
    headings:['Person','Present','Preterite'],
    labels:['yo · I','tú · you','él / ella / usted · he / she / you (formal)','nosotros · we','vosotros · you (plural, informal)','ellos / ellas / ustedes · they / you (plural)'],
    examples:[['What are you doing?','haces already indicates tú, so speakers often leave out the subject.'],['I did my homework yesterday.','hice is the yo preterite form and can describe a completed action yesterday.']]
  }
];
const englishSourceLabels = [
  ['Reddit · Common Arabic expressions','Wikivoyage · Modern Standard Arabic phrasebook'],
  ['Reddit · Using «Конечно» and «Не за что»','Wikivoyage · Russian phrasebook'],
  ['Japanese Stack Exchange · Using もちろん','Reddit · When to use 大丈夫です','Wikivoyage · Japanese phrasebook'],
  ['Reddit · “Por supuesto” and “Claro que sí”','Reddit · How to respond to an apology','Wikivoyage · Spanish phrasebook']
];
const englishSamples = [
  'I like reading books at home.\nOn Saturday I go to the market with a friend.',
  'On Saturday I go to the park.\nI like reading books there.',
  'On Saturdays I go to the park.\nI read books in the park.',
  'On Saturday I go to the market with a friend.\nThen I buy bread and coffee.'
];
const englishText = {
  '四语':'Siyu','语言学习':'Language learning','四语 · 语言学习':'Siyu · Language learning','学习方式':'Study modes','基础学习':'Study','文章精读':'Read an article','生词收藏':'Saved words',
  '学习进度保存在此浏览器':'Progress is saved in this browser','我的学习空间':'My study space','四语学习空间':'Siyu study space',
  '选择语言':'Choose a language','选择原文语言':'Choose the source language','搜索单词或中文释义':'Search words or English meanings','名词分类':'Noun categories',
  '参考资料与社区用例':'Sources and community examples','上一页':'Previous','下一页':'Next','载入示例':'Load example',
  '粘贴原文':'Paste the original text','粘贴一段你想读懂的文章…':'Paste a passage you want to read…',
  '已有中文译文？':'Have an English translation?','粘贴中文译文，每行对应一句原文':'Paste one line of English translation per original sentence.',
  '自动翻译会将原文发送给 MyMemory 翻译服务。也可以使用你自己的中文译文。':'Automatic translation sends the original text to MyMemory. You can also enter your own English translation.',
  '生成对照阅读':'Generate side-by-side reading','原文与译文':'Original and translation',
  '紫色标记是词库中的词汇。点击标记可查看基础释义和收听发音。':'Purple highlights mark words from the vocabulary list. Select one to see its meaning and hear it.',
  '今天，学一点新语言。':'Learn a little today.','从字母、常用词汇和基础语法开始。':'Start with the alphabet, everyday words, and basic grammar.',
  '把文章，读成双语。':'Read in two languages.','逐句对照原文和中文，点击高亮词汇查看释义。':'Compare the original and English sentence by sentence. Select highlighted words to see their meanings.',
  '复习你收藏的单词。':'Review your saved words.','四种语言的收藏都在这里。':'Your saved words from all four languages are here.',
  '平假名与片假名':'Hiragana and katakana','字母表':'Alphabet','例句':'Examples','已学':'Learned',
  '收藏':'Save','取消收藏':'Remove from saved words','标为已学':'Mark as learned','取消已学':'Mark as not learned',
  '播放发音':'Play pronunciation','当前浏览器无法播放语音。':'This browser cannot play speech.','语音暂时无法播放，请检查设备的语言语音设置。':'Speech is unavailable. Check the voice settings on your device.',
  '这个分类里没有匹配的单词。':'No matching words in this category.','点击单词旁的书签，把想复习的词存到这里。':'Select the bookmark beside a word to save it for review.',
  '此句暂无译文。':'No translation available for this sentence.','请输入原文。':'Enter the original text.',
  '正在逐句翻译…':'Translating sentences…','已生成机器译文，适合辅助理解原文。':'Machine translation is ready as a reading aid.'
};

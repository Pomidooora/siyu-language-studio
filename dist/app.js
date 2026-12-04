const icons = {
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 1 0-4h13M8 7h7M8 11h5"/>',
  text: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
  bookmark: '<path data-filled d="M6 4h12v17l-6-4-6 4z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>',
  check: '<path d="m5 12 4 4L19 6"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const $ = id => document.getElementById(id);
const languages = [
  ['ar','ar-SA','阿拉伯语','العربية','ع','#e3f2e9','#327758'],
  ['ru','ru-RU','俄语','Русский','Я','#e8edfc','#4257a4'],
  ['ja','ja-JP','日语','日本語','あ','#f8e8ee','#a34269'],
  ['es','es-ES','西班牙语','Español','ñ','#fbefdf','#966222']
];
const numberNames = [
  'صفر واحد اثنان ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة أحد_عشر اثنا_عشر ثلاثة_عشر أربعة_عشر خمسة_عشر ستة_عشر سبعة_عشر ثمانية_عشر تسعة_عشر عشرون ثلاثون أربعون خمسون ستون سبعون ثمانون تسعون مئة ألف عشرة_آلاف مئة_ألف مليون عشرة_ملايين مئة_مليون',
  'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать двадцать тридцать сорок пятьдесят шестьдесят семьдесят восемьдесят девяносто сто тысяча десять_тысяч сто_тысяч миллион десять_миллионов сто_миллионов',
  'ゼロ 一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 三十 四十 五十 六十 七十 八十 九十 百 千 一万 十万 百万 一千万 一億',
  'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa cien mil diez_mil cien_mil un_millón diez_millones cien_millones'
].map(line => line.split(' ').map(word => word.replaceAll('_', ' ')));
const numberMeanings = [...Array.from({length:21}, (_,i) => i),30,40,50,60,70,80,90,100,1000,10000,100000,1000000,10000000,100000000];
const weekdayNames = [
  'الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت الأحد',
  'понедельник вторник среда четверг пятница суббота воскресенье',
  '月曜日 火曜日 水曜日 木曜日 金曜日 土曜日 日曜日',
  'lunes martes miércoles jueves viernes sábado domingo'
].map(line => line.split(' '));
const weekdayMeanings = [...'一二三四五六日'].map(day => '星期' + day);
const largeNumberLabels = ['1万','10万','100万','1000万','1亿'];
const numberReadings = 'ぜろ いち に さん よん ご ろく なな はち きゅう じゅう じゅういち じゅうに じゅうさん じゅうよん じゅうご じゅうろく じゅうなな じゅうはち じゅうきゅう にじゅう さんじゅう よんじゅう ごじゅう ろくじゅう ななじゅう はちじゅう きゅうじゅう ひゃく せん いちまん じゅうまん ひゃくまん いっせんまん いちおく'.split(' ');
const weekdayReadings = 'げつようび かようび すいようび もくようび きんようび どようび にちようび'.split(' ');
const alphabetCategory = 5;
const phraseCategory = 7;
const nounCategory = 3;
const vocab = [
  numberMeanings.map((n,i) => [String(n),...numberNames.map(words => words[i]),numberReadings[i]]),
  weekdayMeanings.map((day,i) => [day,...weekdayNames.map(words => words[i]),weekdayReadings[i]]),
  ...lists.map((rows,group) => rows.map((row,i) => [...row,japaneseReadings[group][i]]))
];
const nounIndexes = nounThemes.map(({existing,words}) => [
  ...existing.map(name => vocab[nounCategory].findIndex(row => row[0] === name)),
  ...words.map(word => vocab[nounCategory].push(word)-1)
]);
vocab[phraseCategory] = everydayPhrases;
const categories = ['数字','星期','常用动词','基础名词','基础形容词','字母表','语法表','基础常用语'];
const phraseNotes = [
  '以现代标准阿拉伯语为主。日常聊天也常用地方口语，表达会因地区而异。',
  '包含礼貌表达和熟人间的说法。「Конечно」用来答应请求，回应感谢可用「Не за что」。这里的「Я не понял」是男性说法，女性说「Я не поняла」。',
  '以礼貌体为主。「大丈夫ですよ」可用于安抚对方。「またね」适合熟人之间。',
  '收录常用表达。「Por supuesto」用于肯定或答应请求，「No pasa nada」可用于安慰或回应小事的道歉。'
];
const notes = [
  ['独立读法。跟名词连用时，部分数字会随性别和语法改变。','以下是独立使用时的基本形式。','这里使用常见独立读法，如「四」读 よん，「七」读 なな。','这里使用独立读法，如 100 单独使用时写 cien。'],
  ['按周一至周日排列。'],
  ['采用现代标准阿拉伯语。动词用第三人称阳性单数过去式作为词典形式。','动词主要采用未完成体不定式。','动词采用普通体的词典形式。','动词以不定式为主，含常见自复动词。'],
  ['以常见词典形式为主。'],
  ['多数形容词采用阳性单数形式。','多数形容词采用阳性单数主格。','包含い形容词、な形容词和常用描述表达。','有性别变化的形容词通常列阳性单数形式。']
];
const samples = [
  ['أحبّ أن أقرأ كتابًا في البيت.\nيوم السبت أذهب إلى السوق مع صديق.','我喜欢在家看书。\n星期六我和一位朋友去市场。'],
  ['В субботу я иду в парк.\nТам я люблю читать книгу.','星期六我去公园。\n我喜欢在那里看书。'],
  ['土曜日は公園に行きます。\n公園で本を読みます。','星期六我去公园。\n我在公园看书。'],
  ['El sábado voy al mercado con un amigo.\nDespués, compro pan y café.','星期六，我和一位朋友去市场。\n然后，我买面包和咖啡。']
];
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
let studyLocale = read('siyu-study-locale', 'zh') === 'en' ? 'en' : 'zh';
let customWords = read('siyu-custom-words', []);
const manualDrafts = {zh:'',en:''};
const isEnglish = () => studyLocale === 'en';
const tr = key => isEnglish() ? englishText[key] ?? key : key;
const languageName = lang => isEnglish() ? englishLanguages[lang] : languages[lang][2];
const categoryName = group => isEnglish() ? englishCategories[group] : categories[group];
const themeName = theme => isEnglish() ? englishThemes[theme+1] : theme === -1 ? '全部' : nounThemes[theme].name;
function meaningFor(group,index) {
  const value = vocab[group][index][0];
  if (!isEnglish()) return value;
  return group === 0 ? Number(value).toLocaleString('en') : englishMeanings[group][index];
}
function studyProgress(count,total) {
  return tr('已学') + ' ' + count + ' / ' + total;
}
let language = read('siyu-language', 3);
if (!languages[language]) language = 3;
const saved = new Set(read('siyu-saved', []));
const learned = new Set(read('siyu-learned', []));
let category = 0;
let nounTheme = -1;
let page = 0;
let view = 'study';
let readingRun = 0;
let speechTimer;
const perPage = 10;
function notifySpeech(message) {
  $('speech-message').textContent = message;
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => $('speech-message').textContent = '', 4500);
}
const pronunciationBase = document.currentScript?.src
  ? new URL('audio/',document.currentScript.src).href : 'audio/';
let speechRequest = 0;
let currentAudio;

function speak(word, lang, knownWord = word) {
  const request = ++speechRequest;
  clearTimeout(speechTimer);
  $('speech-message').textContent = '';
  currentAudio?.pause();
  currentAudio = undefined;
  const synth = window.speechSynthesis;
  synth?.cancel();

  const [code,locale] = languages[lang];
  const catalog = pronunciationClips[code];
  const clip = Object.hasOwn(catalog,knownWord) ? catalog[knownWord] : null;
  function failed() {
    if (request === speechRequest) notifySpeech(tr('语音暂时无法播放，请重试。'));
  }
  if (clip) {
    currentAudio = new Audio(pronunciationBase + code + '/' + clip + '.mp3');
    currentAudio.addEventListener('error',failed,{once:true});
    currentAudio.play().catch(failed);
    return;
  }

  const voices = synth?.getVoices() ?? [];
  const voice = voices.find(voice => voice.lang.toLowerCase() === locale.toLowerCase()) ??
    voices.find(voice => voice.lang.toLowerCase().split(/[-_]/)[0] === code);
  if (!voice || typeof SpeechSynthesisUtterance !== 'function') {
    notifySpeech(tr('这条内容需要设备提供对应语言的语音。'));
    return;
  }
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = voice.lang;
  utterance.voice = voice;
  utterance.rate = .85;
  utterance.onerror = event => {
    if (!['interrupted','canceled'].includes(event.error)) failed();
  };
  try {
    synth.speak(utterance);
  } catch {
    failed();
  }
}
function element(tag, classes, text) {
  const node = document.createElement(tag);
  if (classes) node.className = classes;
  if (text != null) node.textContent = text;
  return node;
}
function action(name, label, click, pressed) {
  const button = element('button', 'icon-button');
  button.type = 'button';
  button.innerHTML = icon(name);
  if (name === 'check') button.classList.add('learn-button');
  button.title = label;
  button.setAttribute('aria-label',label);
  if (pressed != null) button.setAttribute('aria-pressed',pressed);
  button.onclick = click;
  return button;
}
function toggle(set, key, storage, button, label) {
  if (set.has(key)) set.delete(key); else set.add(key);
  write(storage,[...set]);
  button.setAttribute('aria-pressed', set.has(key));
  button.setAttribute('aria-label', label[Number(set.has(key))]);
  button.title = label[Number(set.has(key))];
}
function wordReading(lang,group,index) {
  const data = vocab[group][index];
  if (lang === 0) return arabicReadings[group]?.[index];
  if (lang === 1) return romanizeRussian(data[2]);
  if (lang === 2) return data[5];
  return '';
}
function wordTerm(word,lang,reading,readingLanguage = lang === 2 ? 'ja' : languages[lang][0] + '-Latn') {
  const term = element('span','word',word);
  term.lang = languages[lang][0];
  term.dir = 'auto';
  const termBlock = element('div','term-block');
  termBlock.append(term);
  if (reading) {
    const guide = element('span','kana-guide',reading);
    guide.lang = readingLanguage;
    guide.dir = 'auto';
    termBlock.append(guide);
  }
  return termBlock;
}
const recallModes = ['both','word','meaning'];
let recallMode = 'both';

function applyRecallMode(row,example) {
  if (recallMode === 'both') return;
  const [word,meaning,actions] = row.children;
  const original = example?.children[0];
  const translation = example?.querySelector('.jlpt-translation');
  const exampleSpeaker = example?.querySelector('.jlpt-example-audio');
  const hideMeaning = recallMode === 'word';
  const showLabel = tr(hideMeaning ? '显示翻译' : '显示答案');
  const button = element('button','secondary recall-reveal',showLabel);
  button.type = 'button';
  row.classList.add('recall-row');
  if (translation) translation.children[0].hidden = true;
  function reveal(visible) {
    word.hidden = !hideMeaning && !visible;
    meaning.hidden = hideMeaning && !visible;
    actions.children[0].hidden = word.hidden;
    if (original) original.hidden = word.hidden;
    if (exampleSpeaker) exampleSpeaker.hidden = word.hidden;
    if (translation) {
      translation.hidden = meaning.hidden;
      translation.open = !translation.hidden;
    }
    if (example) example.hidden = word.hidden && !translation;
    button.setAttribute('aria-expanded',visible);
    button.textContent = visible ? tr('遮住答案') : showLabel;
  }
  button.onclick = () => reveal(button.getAttribute('aria-expanded') !== 'true');
  row.append(button);
  reveal(false);
}
function updateRecallControls() {
  $('memorization-controls').hidden = view === 'reading' || (view === 'study' && !vocab[category]);
}
recallModes.forEach(mode => {
  $('recall-'+mode).onclick = () => {
    if (mode === recallMode) return;
    recallMode = mode;
    recallModes.forEach(value => $('recall-'+value).setAttribute('aria-pressed',value === mode));
    if (view === 'review') renderSaved();
    else if (view === 'jlpt') renderJlptWords();
    else if (view === 'study') renderWords();
  };
});
function rowFor(lang, group, index) {
  const data = vocab[group][index];
  const word = data[lang+1];
  const key = [lang,group,index].join(':');
  const row = element('div','row');
  const reading = wordReading(lang,group,index);
  const termBlock = wordTerm(word,lang,reading);
  const largeLabel = group === 0 ? largeNumberLabels[index - (numberMeanings.length - largeNumberLabels.length)] : '';
  const label = largeLabel && !isEnglish() ? largeLabel + ' · ' + Number(data[0]).toLocaleString('en') : meaningFor(group,index);
  const meaning = element('span','meaning',label + (view === 'review' ? ' · ' + languageName(lang) : ''));
  const controls = element('div','actions');
  const labels = ['收藏','取消收藏'].map(tr);
  const save = action('bookmark',labels[Number(saved.has(key))],() => {
    toggle(saved,key,'siyu-saved',save,labels);
    if (view === 'review') renderSaved();
  },saved.has(key));
  const states = ['标为已学','取消已学'].map(tr);
  const check = action('check',states[Number(learned.has(key))],() => {
    toggle(learned,key,'siyu-learned',check,states);
    row.classList.toggle('learned-row',learned.has(key));
    if (vocab[category]) renderProgress();
  },learned.has(key));
  // Whole Japanese phrases keep their original spelling for speech, including particles.
  const spoken = group === 0 && lang === 2 ? reading : word;
  controls.append(action('audio',tr('播放发音'),() => speak(spoken,lang)),save,check);
  row.classList.toggle('learned-row',learned.has(key));
  row.append(termBlock,meaning,controls);
  applyRecallMode(row);
  return row;
}
function toKatakana(reading) {
  return reading.replace(/[ぁ-ゖ]/g, char => String.fromCharCode(char.charCodeAt(0)+96));
}
function visibleIndexes() {
  return category === nounCategory && nounTheme !== -1
    ? nounIndexes[nounTheme] : vocab[category].map((_,index) => index);
}
function renderProgress() {
  const indexes = visibleIndexes();
  const count = indexes.filter(i => learned.has([language,category,i].join(':'))).length;
  $('progress').textContent = studyProgress(count,indexes.length);
}
function normalize(s, lang = language) {
  const normalized = s.normalize('NFC').toLowerCase().replace(/’/g,"'");
  return lang === 0 ? normalized.replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا') : normalized;
}
function normalizeLatin(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\p{M}ʿʾʹʺ']/gu,'');
}
function renderWords() {
  updateRecallControls();
  const isLesson = !vocab[category];
  $('noun-themes').hidden = category !== nounCategory;
  $('phrase-sources').hidden = category !== phraseCategory;
  $('vocab-panel').hidden = isLesson;
  $('lesson-panel').hidden = !isLesson;
  $('search').parentElement.hidden = isLesson;
  [...$('categories').children].forEach((button,i) => button.setAttribute('aria-pressed',i === category));
  if (isLesson) { renderLesson(); return; }
  const query = normalize($('search').value.trim());
  const latinQuery = language < 2 ? normalizeLatin(query) : '';
  const matches = visibleIndexes().filter(index => {
    const data = vocab[category][index];
    const label = category === 0 ? largeNumberLabels[index - (numberMeanings.length - largeNumberLabels.length)] : '';
    const reading = wordReading(language,category,index);
    return normalize(data[language+1]).includes(query) || normalize(meaningFor(category,index)).includes(query) || (category === 0 && data[0].includes(query))
      || (label && normalize(label).includes(query))
      || (reading && normalize(reading).includes(query))
      || (latinQuery && normalizeLatin(reading).includes(latinQuery))
      || (language === 2 && toKatakana(reading).includes(query));
  });
  const pages = Math.max(1, Math.ceil(matches.length/perPage));
  page = Math.min(page,pages-1);
  $('category-title').textContent = category === nounCategory && nounTheme !== -1 ? themeName(nounTheme) : categoryName(category);
  const vocabularyNotes = isEnglish() ? englishVocabularyNotes : notes;
  const currentPhraseNotes = isEnglish() ? englishPhraseNotes : phraseNotes;
  $('lesson-note').textContent = category === phraseCategory ? currentPhraseNotes[language] : vocabularyNotes[category][language] ?? vocabularyNotes[category][0];
  if (category === phraseCategory) renderPhraseSources();
  renderProgress();
  $('words').replaceChildren(...matches.slice(page*perPage,(page+1)*perPage).map(index => rowFor(language,category,index)));
  if (!matches.length) $('words').append(element('div','empty',tr('这个分类里没有匹配的单词。')));
  $('page-number').textContent = (page+1) + ' / ' + pages;
  $('previous').disabled = page === 0;
  $('next').disabled = page >= pages-1;
}
function renderPhraseSources() {
  $('phrase-links').replaceChildren(...phraseSources[language].map(([label,url],i) => {
    const item = element('li');
    const link = element('a','',isEnglish() ? englishSourceLabels[language][i] : label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.append(link);
    return item;
  }));
}
function renderLesson() {
  const lang = language;
  const isAlphabet = category === alphabetCategory;
  const lesson = grammar[lang];
  const english = isEnglish() ? englishGrammar[lang] : null;
  const entries = isAlphabet ? alphabet[lang] : [...lesson.rows, ...lesson.examples];
  const keys = entries.map((_,i) => 'lesson:' + [lang,category,i].join(':'));
  const progressLabel = element('span','progress');
  const updateProgress = () => {
    progressLabel.textContent = studyProgress(keys.filter(key => learned.has(key)).length,keys.length);
  };
  function completion(index, row) {
    const key = keys[index];
    const labels = ['标为已学','取消已学'].map(tr);
    const done = action('check',labels[Number(learned.has(key))],() => {
      toggle(learned,key,'siyu-learned',done,labels);
      row.classList.toggle('learned-row',learned.has(key));
      updateProgress();
    },learned.has(key));
    row.classList.toggle('learned-row',learned.has(key));
    return done;
  }
  function pronunciation(word, spoken = word) {
    const group = element('div','pronunciation');
    const term = element('bdi','',word);
    term.lang = languages[lang][0];
    group.append(term,action('audio',tr('播放发音')+' · '+word,() => speak(spoken,lang)));
    return group;
  }
  const head = element('div','panel-head');
  const copy = element('div');
  const title = isAlphabet ? tr(lang === 2 ? '平假名与片假名' : '字母表') : english ? lesson.title.split(' · ')[0] + ' · to do' : lesson.title;
  copy.append(element('h3','',title),element('p','',isAlphabet ? (isEnglish() ? englishAlphabetNotes : alphabetNotes)[lang] : english?.note ?? lesson.note));
  head.append(copy,progressLabel);
  updateProgress();
  const panel = $('lesson-panel');
  panel.replaceChildren(head);
  if (isAlphabet) {
    const grid = element('div','alphabet-grid');
    entries.forEach(([glyph,guide,spoken],i) => {
      const row = element('div','alphabet-card');
      row.append(pronunciation(glyph,spoken),element('span','letter-guide',guide),completion(i,row));
      grid.append(row);
    });
    panel.append(grid);
    return;
  }
  const scroll = element('div','grammar-scroll');
  const table = element('table','grammar-table');
  const header = table.createTHead().insertRow();
  [...(english?.headings ?? lesson.headings),tr('已学')].forEach(label => {
    const heading = element('th','',label);
    heading.scope = 'col';
    header.append(heading);
  });
  const body = table.createTBody();
  lesson.rows.forEach(([label,...forms],i) => {
    const row = body.insertRow();
    const heading = element('th','',english?.labels[i] ?? label);
    heading.scope = 'row';
    row.append(heading);
    forms.forEach(form => {
      const cell = row.insertCell();
      form.split(' / ').forEach(word => cell.append(pronunciation(word)));
    });
    row.insertCell().append(completion(i,row));
  });
  scroll.append(table);
  panel.append(scroll,element('h3','grammar-examples-heading',tr('例句')));
  lesson.examples.forEach(([sentence,translation,note],i) => {
    const row = element('div','grammar-example');
    const text = element('div');
    text.append(pronunciation(sentence),element('p','',english?.examples[i][0] ?? translation),element('p','grammar-note',english?.examples[i][1] ?? note));
    row.append(text,completion(lesson.rows.length+i,row));
    panel.append(row);
  });
}
function persistCustomWords(next) {
  try {
    localStorage.setItem('siyu-custom-words',JSON.stringify(next));
    customWords = next;
    return true;
  } catch {
    $('custom-status').textContent = tr('当前浏览器无法保存生词。');
    return false;
  }
}
function renderCustomWord(entry) {
  const {id,lang,word,meaning,reading,done} = entry;
  const row = element('div','row');
  const description = element('div','meaning',meaning);
  description.dir = 'auto';
  description.append(element('small','custom-word-meta',languageName(lang) + ' · ' + tr('手动添加')));
  row.classList.toggle('learned-row',done);
  const states = ['标为已学','取消已学'].map(tr);
  const controls = element('div','actions');
  let currentDone = done;
  const check = action('check',states[Number(done)],() => {
    const nextDone = !currentDone;
    if (!persistCustomWords(customWords.map(item => item.id === id ? {...item,done:nextDone} : item))) return;
    currentDone = nextDone;
    const label = states[Number(nextDone)];
    check.setAttribute('aria-pressed',nextDone);
    check.setAttribute('aria-label',label);
    check.title = label;
    row.classList.toggle('learned-row',nextDone);
  },done);
  controls.append(
    action('audio',tr('播放发音'),() => speak(word,lang)),
    action('trash',tr('删除生词'),() => {
      if (!window.confirm(tr('删除这条生词？'))) return;
      if (persistCustomWords(customWords.filter(item => item.id !== id))) {
        $('custom-status').textContent = tr('已删除生词。');
        renderSaved();
        $('add-word').focus();
      }
    }),
    check
  );
  row.append(wordTerm(word,lang,reading),description,controls);
  applyRecallMode(row);
  return row;
}
const jlptTitles = ['N1 绿宝书','考试真题词汇','N2 绿宝书'];
const jlptGroups = ['单元','考期','课次'];
let jlptSource = 0;
const jlptDefaultGroups = ['U01','2026.07','1–8'];
const examSections = [['vocab','词汇'],['reading','阅读词汇'],['grammar','语法']];
const bookSections = [
  ['noun','名词'],['suru','动作性名词（サ变）',[['suru-transitive','他动词用法'],['suru-intransitive','自动词用法'],['suru-both','自他两用']]],
  ['verb','动词',[['verb-transitive','他动词'],['verb-intransitive','自动词']]],
  ['adjective','形容词',[['adjective-i','一类形容词（い）'],['adjective-na','二类形容词（な）']]],
  ['adverb','副词与拟态词',[['adverb-ordinary','普通副词'],['adverb-mimetic','拟态词／状态副词']]],
  ['loanword','片假名外来语'],['other','其他']
];
let jlptGroup = jlptDefaultGroups[0];
let jlptSection = '';
let jlptSubsection = '';
let jlptPage = 0;
const jlptEntries = jlptMaterials.map(groups => Object.entries(groups).flatMap(([group,rows]) =>
  rows.map(([word,reading,zh,en,detail,section,sentence,translation],index) => ({
    key:['jlpt',group,index].join(':'), group, word, reading, zh, en, detail, section, sentence, translation
  }))));
const jlptByKey = new Map(jlptEntries.flat().map(entry => [entry.key,entry]));
function jlptLabel(group) {
  if (group === 'loan') return tr('外来语总表');
  if (group === '1–8' || group === '9–16') return tr('第 ' + group + ' 课');
  const date = /^(\d{4})\.(\d{2})$/.exec(group);
  if (date) return isEnglish() ? group : date[1] + ' 年 ' + Number(date[2]) + ' 月';
  return group;
}
function renderJlptExample(sentence,translation) {
  const wrapper = element('div','jlpt-example');
  const original = element('p','',sentence);
  original.lang = 'ja';
  wrapper.append(original);
  if (translation) {
    const reveal = element('details','jlpt-translation');
    const summary = element('summary','',tr('显示中文'));
    const text = element('p','',translation);
    text.lang = 'zh-CN';
    reveal.append(summary,text);
    reveal.addEventListener('toggle',() => {
      summary.textContent = tr(reveal.open ? '隐藏中文' : '显示中文');
    });
    wrapper.append(reveal);
  }
  const speaker = action('audio',tr('播放例句'),() => speak(sentence,2));
  speaker.classList.add('jlpt-example-audio');
  wrapper.append(speaker);
  return wrapper;
}
function renderJlptWord(entry, inCollection = false) {
  const {key,group,word,reading,zh,en,detail,sentence,translation} = entry;
  const row = element('div','row jlpt-row');
  const hasLoanwordGloss = Boolean(en && /[ァ-ヶ]/.test(word));
  const term = hasLoanwordGloss ? wordTerm(word,2,en,'en') : wordTerm(word,2,toHiragana(reading));
  const englishMeaning = isEnglish() && en && !hasLoanwordGloss;
  const meaning = element('div','meaning',englishMeaning ? en : zh);
  meaning.lang = englishMeaning ? 'en' : 'zh-CN';
  const meta = element('small','custom-word-meta',[inCollection ? 'JLPT · '+jlptLabel(group) : '',detail].filter(Boolean).join(' · '));
  if (meta.textContent) meaning.append(meta);
  const labels = ['收藏','取消收藏'].map(tr);
  const save = action('bookmark',labels[Number(saved.has(key))],() => {
    toggle(saved,key,'siyu-saved',save,labels);
    if (inCollection) renderSaved();
  },saved.has(key));
  const states = ['标为已学','取消已学'].map(tr);
  const check = action('check',states[Number(learned.has(key))],() => {
    toggle(learned,key,'siyu-learned',check,states);
    row.classList.toggle('learned-row',learned.has(key));
    if (!inCollection) renderJlptProgress();
  },learned.has(key));
  const controls = element('div','actions');
  controls.append(action('audio',tr('播放发音'),() => speak(reading.split(/[・／]/)[0],2)),save,check);
  row.classList.toggle('learned-row',learned.has(key));
  row.append(term,meaning,controls);
  const example = sentence ? renderJlptExample(sentence,translation) : null;
  if (example) row.append(example);
  applyRecallMode(row,example);
  return row;
}
function toHiragana(reading) {
  return reading.replace(/[ァ-ヶ]/g,char => String.fromCharCode(char.charCodeAt(0)-96));
}
function selectedJlptEntries() {
  const filter = jlptSubsection || jlptSection;
  return jlptEntries[jlptSource].filter(({group,section}) =>
    (!jlptGroup || jlptGroup === group) &&
    (!filter || section === filter || section?.startsWith(filter + '-')));
}
function renderJlptProgress() {
  const rows = selectedJlptEntries();
  $('jlpt-progress').textContent = studyProgress(rows.filter(entry => learned.has(entry.key)).length,rows.length);
}
function renderJlptWords() {
  const query = normalize(toHiragana($('jlpt-search').value.trim()),2);
  const matches = selectedJlptEntries().filter(({word,reading,zh,en}) =>
    [word,reading,zh,en].some(value => normalize(toHiragana(value),2).includes(query)));
  const pages = Math.max(1,Math.ceil(matches.length/perPage));
  jlptPage = Math.min(jlptPage,pages-1);
  const rows = matches.slice(jlptPage*perPage,(jlptPage+1)*perPage).map(entry => renderJlptWord(entry));
  $('jlpt-rows').replaceChildren(...rows);
  if (!rows.length) $('jlpt-rows').append(element('div','empty',tr('这个分类里没有匹配的单词。')));
  $('jlpt-page').textContent = (jlptPage+1) + ' / ' + pages;
  $('jlpt-previous').disabled = jlptPage === 0;
  $('jlpt-next').disabled = jlptPage >= pages-1;
  renderJlptProgress();
}
function renderJlpt() {
  const tabs = (names,indices) => names.map((name,i) => {
    const source = indices[i];
    const button = element('button','',tr(name));
    button.type = 'button';
    button.setAttribute('aria-pressed',source === jlptSource || name === 'N2' && jlptSource > 0);
    button.onclick = () => {
      if (source === jlptSource || name === 'N2' && jlptSource > 0) return;
      jlptSource = source;
      jlptGroup = jlptDefaultGroups[source];
      jlptSection = jlptSubsection = '';
      jlptPage = 0;
      $('jlpt-search').value = '';
      renderJlpt();
    };
    return button;
  });
  $('jlpt-levels').replaceChildren(...tabs(['N1','N2'],[0,1]));
  $('jlpt-n2-sources').hidden = jlptSource === 0;
  $('jlpt-n2-sources').replaceChildren(...tabs(jlptTitles.slice(1),[1,2]));
  $('jlpt-group-label').textContent = tr(jlptGroups[jlptSource]);
  $('jlpt-dataset-title').textContent = tr(jlptTitles[jlptSource]);
  const groupKeys = Object.keys(jlptMaterials[jlptSource]);
  if (jlptSource === 0) groupKeys.push(groupKeys.shift());
  if (jlptSource === 1) groupKeys.reverse();
  $('jlpt-group').replaceChildren(...['',...groupKeys].map(group => {
    const option = element('option','',group ? jlptLabel(group) : tr('全部'));
    option.value = group;
    return option;
  }));
  $('jlpt-group').value = jlptGroup;
  renderJlptSections();
  renderJlptWords();
}
function renderJlptSections() {
  const sections = jlptSource === 1 ? examSections : bookSections;
  const children = sections.find(([key]) => key === jlptSection)?.[2] ?? [];
  $('jlpt-section-field').hidden = jlptSource === 0;
  $('jlpt-subsection-field').hidden = jlptSource !== 2 || children.length === 0;
  $('jlpt-section-label').textContent = tr(jlptSource === 1 ? '栏目' : '词类');
  function options(id,values,selected) {
    const select = $(id);
    select.replaceChildren(...[['','全部'],...values].map(([key,label]) => {
      const option = element('option','',tr(label));
      option.value = key;
      return option;
    }));
    select.value = selected;
  }
  options('jlpt-section',sections,jlptSection);
  options('jlpt-subsection',children,jlptSubsection);
}
$('jlpt-section').onchange = () => {
  jlptSection = $('jlpt-section').value;
  jlptSubsection = '';
  jlptPage = 0;
  renderJlptSections();
  renderJlptWords();
};
$('jlpt-subsection').onchange = () => {
  jlptSubsection = $('jlpt-subsection').value;
  jlptPage = 0;
  renderJlptWords();
};
$('jlpt-group').onchange = () => { jlptGroup = $('jlpt-group').value; jlptPage = 0; renderJlptWords(); };
$('jlpt-search').oninput = () => { jlptPage = 0; renderJlptWords(); };
$('jlpt-previous').onclick = () => { jlptPage--; renderJlptWords(); };
$('jlpt-next').onclick = () => { jlptPage++; renderJlptWords(); };
function renderSaved() {
  const collected = [];
  for (const key of [...saved].reverse()) {
    const jlpt = jlptByKey.get(key);
    if (jlpt) {
      collected.push(renderJlptWord(jlpt,true));
      continue;
    }
    const [lang,group,index] = key.split(':').map(Number);
    if (languages[lang] && vocab[group]?.[index]) collected.push(rowFor(lang,group,index));
  }
  $('saved').replaceChildren(...[...customWords].reverse().map(renderCustomWord),...collected);
  if (!$('saved').childElementCount) $('saved').append(element('div','empty',tr('你可以手动添加生词，或收藏词库中的词。')));
}
function showCustomForm(open) {
  $('custom-word-form').hidden = !open;
  $('add-word').setAttribute('aria-expanded',open);
  if (open) $('custom-term').focus();
  else $('add-word').focus();
}
$('add-word').onclick = () => {
  const open = $('custom-word-form').hidden;
  $('custom-status').textContent = '';
  if (open) $('custom-language').value = String(language);
  showCustomForm(open);
};
$('cancel-word').onclick = () => showCustomForm(false);
$('custom-word-form').onsubmit = event => {
  event.preventDefault();
  const lang = Number($('custom-language').value);
  const word = $('custom-term').value.trim();
  const meaning = $('custom-meaning').value.trim();
  const reading = $('custom-reading').value.trim();
  if (!languages[lang] || !word || !meaning) {
    $('custom-status').textContent = tr('请输入原词和释义。');
    return;
  }
  if (customWords.some(item => item.lang === lang && normalize(item.word,lang) === normalize(word,lang) && item.meaning === meaning)) {
    $('custom-status').textContent = tr('这个词和释义已经添加过了。');
    return;
  }
  const entry = {id:crypto.randomUUID(), lang, word, meaning, reading, done:false};
  if (!persistCustomWords([...customWords,entry])) return;
  $('custom-word-form').reset();
  showCustomForm(false);
  $('custom-status').textContent = tr('已添加生词。');
  renderSaved();
};
function resetReading() {
  readingRun++;
  $('translate').disabled = false;
  $('reading-status').textContent = '';
  $('results').hidden = true;
}
function chooseLanguage(i) {
  if (language !== i) {
    language = i;
    write('siyu-language', i);
    page = 0;
    resetReading();
    $('article').removeAttribute('lang');
    $('article').dir = 'auto';
  }
  [...$('languages').children].forEach((button,index) => button.setAttribute('aria-pressed',index === i));
  updateJlptNav();
  $('study-title').textContent = languageName(i) + ' · ' + tr('基础学习');
  renderWords();
}
function renderStudyControls() {
  ['languages','categories','noun-themes'].forEach(id => $(id).replaceChildren());
  languages.forEach(([code,,,native,letter,bg,fg],i) => {
    const button = element('button','language');
    button.type = 'button';
    button.style.setProperty('--chip',bg);
    button.style.setProperty('--letter',fg);
    const badge = element('span','letter',letter);
    badge.setAttribute('aria-hidden','true');
    const names = element('span');
    const endonym = element('small','',native);
    endonym.lang = code;
    names.append(element('strong','',languageName(i)),endonym);
    button.append(badge,names);
    button.onclick = () => chooseLanguage(i);
    $('languages').append(button);
  });
  categories.forEach((_,i) => {
    const button = element('button','',categoryName(i));
    button.type = 'button';
    const count = vocab[i]?.length;
    if (count) button.append(element('small','',count));
    button.onclick = () => { category = i; page = 0; renderWords(); };
    $('categories').append(button);
  });
  Array.from({length:nounThemes.length+1},(_,i) => i).forEach(i => {
    const button = element('button','',themeName(i-1));
    button.type = 'button';
    button.setAttribute('aria-pressed',i === nounTheme+1);
    button.onclick = () => {
      nounTheme = i-1;
      page = 0;
      [...$('noun-themes').children].forEach((tab,j) => tab.setAttribute('aria-pressed',i === j));
      renderWords();
    };
    $('noun-themes').append(button);
  });
}
$('previous').onclick = () => { page--; renderWords(); };
$('next').onclick = () => { page++; renderWords(); };
$('search').oninput = () => { page = 0; renderWords(); };
function updateJlptNav() {
  const link = document.querySelector('[data-page="jlpt"]');
  if (link) link.hidden = language !== 2 && view !== 'jlpt';
}
function route() {
  const target = location.hash.slice(1);
  view = ['reading','review','jlpt'].includes(target) ? target : 'study';
  if (view === 'jlpt' && language !== 2) chooseLanguage(2);
  updateRecallControls();
  updateJlptNav();
  document.querySelectorAll('.view').forEach(section => section.hidden = section.id !== view);
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === view) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  $('language-title').textContent = tr(view === 'reading' ? '选择原文语言' : '选择语言');
  document.querySelector('.language-section').hidden = view === 'review' || view === 'jlpt';
  const headings = {
    study: ['今天，学一点新语言。','从字母、常用词汇和基础语法开始。'],
    reading: ['把文章，读成双语。','逐句对照原文和中文，点击高亮词汇查看释义。'],
    review: ['复习你收藏的单词。','四种语言的收藏都在这里。'],
    jlpt: ['日语进阶词汇','按绿宝书单元或真题考期学习，收藏生词并记录进度。']
  };
  [$('title').textContent,$('subtitle').textContent] = headings[view].map(tr);
  if (view === 'review') renderSaved();
  if (view === 'jlpt') renderJlpt();
  if (view === 'study') renderWords();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.querySelectorAll('nav a, .brand').forEach(link => link.addEventListener('click',event => {
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null,'',link.hash);
  route();
}));
window.addEventListener('popstate',route);

function splitSentences(text, lang) {
  const segmenter = new Intl.Segmenter(languages[lang][0], {granularity:'sentence'});
  return text.split(/\r?\n/).flatMap(line => [...segmenter.segment(line)].map(({segment}) => segment.trim()).filter(Boolean));
}
const dictionaries = languages.map((_,lang) => {
  const dictionary = new Map();
  vocab.forEach((rows,group) => rows.forEach((data,index) => {
    const key = normalize(data[lang+1],lang);
    if (!dictionary.has(key)) dictionary.set(key,[]);
    dictionary.get(key).push({data,group,index});
  }));
  return dictionary;
});
function renderHighlighted(target, sentence, lang) {
  const dictionary = dictionaries[lang];
  const parts = [...new Intl.Segmenter(languages[lang][0], {granularity:'word'}).segment(sentence)];
  const maxTerms = 9;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    let match;
    let exact;
    let end = i;
    if (part.isWordLike) {
      const limit = Math.min(parts.length-1,i+maxTerms);
      for (let j = limit; j >= i; j--) {
        if (!parts[j].isWordLike) continue;
        const phrase = sentence.slice(part.index,parts[j].index + parts[j].segment.length);
        const key = normalize(phrase,lang);
        match = dictionary.get(key);
        if (!match && lang === 0) match = dictionary.get(key.replace(/^[وف]?(?:ال|بال|لل)/,''));
        if (match) { exact = phrase; end = j; break; }
      }
    }
    if (!match) { target.append(part.segment); continue; }
    const button = element('button','highlight',exact);
    button.type = 'button';
    button.onclick = () => {
      const lookup = $('lookup');
      const terms = [...new Set(match.map(({group,index}) => meaningFor(group,index)))].join(isEnglish() ? ', ' : '、');
      const {data,group} = match[0];
      const knownWord = lang === 2 && group === 0 ? data[5] : data[lang+1];
      lookup.replaceChildren(element('strong','',exact),element('span','',terms),action('audio',tr('播放发音'),() => speak(exact,lang,knownWord)));
      lookup.hidden = false;
      lookup.scrollIntoView({block:'nearest'});
    };
    target.append(button);
    i = end;
  }
}
function showPairs(sentences, translations, lang) {
  $('lookup').hidden = true;
  $('pairs').replaceChildren(...sentences.map((sentence,i) => {
    const pair = element('div','pair');
    const original = element('div','original');
    original.lang = languages[lang][0];
    original.dir = 'auto';
    renderHighlighted(original,sentence,lang);
    pair.append(original,element('div','',translations[i] || tr('此句暂无译文。')));
    return pair;
  }));
  $('results').hidden = false;
}
$('sample').onclick = () => {
  resetReading();
  const [text,zh] = samples[language];
  Object.assign(manualDrafts,{zh,en:englishSamples[language]});
  const translations = manualDrafts[studyLocale];
  $('article').value = text;
  $('manual').value = translations;
  showPairs(text.split('\n'),translations.split('\n'),language);
};
async function translateSentence(sentence, lang, target) {
  if (new TextEncoder().encode(sentence).length > 500) return '';
  const query = new URLSearchParams({q:sentence,langpair:languages[lang][0]+'|'+target,mt:'1'});
  try {
    const response = await fetch('https://api.mymemory.translated.net/get?' + query, {signal:AbortSignal.timeout(12000)});
    if (!response.ok) return '';
    const data = await response.json();
    if (Number(data.responseStatus) !== 200 || typeof data.responseData?.translatedText !== 'string') return '';
    const translation = data.responseData.translatedText.trim();
    const expectedScript = target === 'en' ? /[A-Za-z]/ : /\p{Script=Han}/u;
    return expectedScript.test(translation) && normalize(translation,lang) !== normalize(sentence,lang) ? translation : '';
  } catch { return ''; }
}
$('reader').onsubmit = async event => {
  event.preventDefault();
  resetReading();
  const current = readingRun;
  const lang = language;
  const target = isEnglish() ? 'en' : 'zh-CN';
  const raw = $('article').value.trim();
  const sentences = splitSentences(raw,lang);
  if (!sentences.length) { $('reading-status').textContent = tr('请输入原文。'); return; }
  const manual = $('manual').value.trim();
  if (manual) {
    const lines = manual.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (lines.length !== sentences.length) {
      $('reading-status').textContent = isEnglish() ? 'Found ' + sentences.length + ' original sentences. Enter the same number of English lines, one per sentence.' : '已识别 ' + sentences.length + ' 句原文，请输入相同数量的中文译文，每句一行。';
      showPairs(sentences,[],lang);
      return;
    }
    showPairs(sentences,lines,lang);
    return;
  }
  $('translate').disabled = true;
  $('reading-status').textContent = tr('正在逐句翻译…');
  const translations = [];
  for (let i = 0; i < sentences.length; i += 5) {
    translations.push(...await Promise.all(sentences.slice(i,i+5).map(sentence => translateSentence(sentence,lang,target))));
    if (current !== readingRun) return;
    $('reading-status').textContent = isEnglish() ? 'Processed ' + translations.length + ' / ' + sentences.length + ' sentences…' : '已处理 ' + translations.length + ' / ' + sentences.length + ' 句…';
  }
  $('translate').disabled = false;
  showPairs(sentences,translations,lang);
  const missing = translations.filter(text => !text).length;
  const unavailable = isEnglish()
    ? missing + ' sentences have no English translation. Split long sentences across lines and try again, or paste your own translation.'
    : missing + ' 句未取得中文译文。可以将长句分行后重试，或粘贴中文译文。已返回的译文由机器生成。';
  $('reading-status').textContent = missing ? unavailable : tr('已生成机器译文，适合辅助理解原文。');
};
$('article').dir = 'auto';
$('article').addEventListener('input', () => {
  manualDrafts.zh = manualDrafts.en = '';
  $('manual').value = '';
  resetReading();
});
$('manual').addEventListener('input',() => {
  manualDrafts[studyLocale] = $('manual').value;
  resetReading();
});
const localizedNodes = [
  ...Array.from(document.querySelectorAll('[data-i18n]'),node => [node,'textContent',node.textContent]),
  ...Array.from(document.querySelectorAll('[data-i18n-placeholder]'),node => [node,'placeholder',node.placeholder])
];
const localizedLabels = Array.from(document.querySelectorAll('[data-i18n-aria]'),node => [node,node.getAttribute('aria-label')]);
function applyLocale() {
  document.documentElement.lang = isEnglish() ? 'en' : 'zh-CN';
  document.title = tr('四语 · 语言学习');
  localizedNodes.forEach(([node,property,key]) => node[property] = tr(key));
  localizedLabels.forEach(([node,key]) => node.setAttribute('aria-label',tr(key)));
  $('study-locale').value = studyLocale;
  const selected = $('custom-language').value || String(language);
  $('custom-language').replaceChildren(...languages.map((_,i) => {
    const option = element('option','',languageName(i));
    option.value = String(i);
    return option;
  }));
  $('custom-language').value = selected;
  $('custom-status').textContent = '';
  renderStudyControls();
  chooseLanguage(language);
  route();
}
$('study-locale').onchange = event => {
  manualDrafts[studyLocale] = $('manual').value;
  studyLocale = event.target.value === 'en' ? 'en' : 'zh';
  write('siyu-study-locale',studyLocale);
  $('manual').value = manualDrafts[studyLocale];
  resetReading();
  applyLocale();
};
applyLocale();

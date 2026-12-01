const icons = {
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 1 0-4h13M8 7h7M8 11h5"/>',
  text: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
  bookmark: '<path data-filled d="M6 4h12v17l-6-4-6 4z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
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
  'صفر واحد اثنان ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة أحد_عشر اثنا_عشر ثلاثة_عشر أربعة_عشر خمسة_عشر ستة_عشر سبعة_عشر ثمانية_عشر تسعة_عشر عشرون ثلاثون أربعون خمسون ستون سبعون ثمانون تسعون مئة ألف',
  'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать двадцать тридцать сорок пятьдесят шестьдесят семьдесят восемьдесят девяносто сто тысяча',
  'ゼロ 一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 三十 四十 五十 六十 七十 八十 九十 百 千',
  'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa cien mil'
].map(line => line.split(' ').map(word => word.replaceAll('_', ' ')));
const numberMeanings = [...Array.from({length:21}, (_,i) => i),30,40,50,60,70,80,90,100,1000];
const weekdayNames = [
  'الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت الأحد',
  'понедельник вторник среда четверг пятница суббота воскресенье',
  '月曜日 火曜日 水曜日 木曜日 金曜日 土曜日 日曜日',
  'lunes martes miércoles jueves viernes sábado domingo'
].map(line => line.split(' '));
const weekdayMeanings = [...'一二三四五六日'].map(day => '星期' + day);
const vocab = [numberMeanings.map((n,i) => [String(n),...numberNames.map(words => words[i])]),
  weekdayMeanings.map((day,i) => [day,...weekdayNames.map(words => words[i])]),...lists];
const categories = ['数字','星期','常用动词','基础名词','基础形容词','字母表','语法表'];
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
let language = read('siyu-language', 3);
if (!languages[language]) language = 3;
const saved = new Set(read('siyu-saved', []));
const learned = new Set(read('siyu-learned', []));
let category = 0;
let page = 0;
let view = 'study';
let readingRun = 0;
let speechTimer;
const perPage = 10;
const voiceAliases = { '一':'いち','二':'に','三':'さん','四':'よん','五':'ご','六':'ろく','七':'なな','八':'はち','九':'きゅう','十':'じゅう' };
function voiceText(word, lang) {
  if (lang !== 2 || !/^[一二三四五六七八九十百千]+$/.test(word)) return word;
  return [...word].map(char => voiceAliases[char] ?? ({百:'ひゃく',千:'せん'})[char]).join('');
}
function notifySpeech(message) {
  $('speech-message').textContent = message;
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => $('speech-message').textContent = '', 4500);
}
function speak(word, lang) {
  if (!('speechSynthesis' in window)) return notifySpeech('当前浏览器无法播放语音。');
  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  const voice = voices.find(v => v.lang.toLowerCase() === languages[lang][1].toLowerCase()) ??
    voices.find(v => v.lang.toLowerCase().split(/[-_]/)[0] === languages[lang][0]);
  if (voices.length && !voice) return notifySpeech('此设备尚未安装' + languages[lang][2] + '语音。');
  const utterance = new SpeechSynthesisUtterance(voiceText(word, lang));
  utterance.lang = languages[lang][1];
  if (voice) utterance.voice = voice;
  utterance.rate = .85;
  utterance.onerror = event => {
    if (!['interrupted','canceled'].includes(event.error)) notifySpeech('语音暂时无法播放，请检查设备的语言语音设置。');
  };
  synth.cancel();
  synth.speak(utterance);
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
function rowFor(lang, group, index) {
  const data = vocab[group][index];
  const word = data[lang+1];
  const key = [lang,group,index].join(':');
  const row = element('div','row');
  const term = element('span','word',word);
  term.lang = languages[lang][0];
  term.dir = 'auto';
  const meaning = element('span','meaning',data[0] + (view === 'review' ? ' · ' + languages[lang][2] : ''));
  const controls = element('div','actions');
  const labels = ['收藏','取消收藏'];
  const save = action('bookmark',labels[Number(saved.has(key))],() => {
    toggle(saved,key,'siyu-saved',save,labels);
    if (view === 'review') renderSaved();
  },saved.has(key));
  const states = ['标为已学','取消已学'];
  const check = action('check',states[Number(learned.has(key))],() => {
    toggle(learned,key,'siyu-learned',check,states);
    row.classList.toggle('learned-row',learned.has(key));
    if (category < vocab.length) renderProgress();
  },learned.has(key));
  controls.append(action('audio','播放发音',() => speak(word,lang)),save,check);
  row.classList.toggle('learned-row',learned.has(key));
  row.append(term,meaning,controls);
  return row;
}
function renderProgress() {
  const count = vocab[category].filter((_,i) => learned.has([language,category,i].join(':'))).length;
  $('progress').textContent = '已学 ' + count + ' / ' + vocab[category].length;
}
function normalize(s, lang = language) {
  const normalized = s.normalize('NFC').toLowerCase();
  return lang === 0 ? normalized.replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا') : normalized;
}
function renderWords() {
  const isLesson = category >= vocab.length;
  $('vocab-panel').hidden = isLesson;
  $('lesson-panel').hidden = !isLesson;
  $('search').parentElement.hidden = isLesson;
  [...$('categories').children].forEach((button,i) => button.setAttribute('aria-pressed',i === category));
  if (isLesson) { renderLesson(); return; }
  const query = normalize($('search').value.trim());
  const matches = vocab[category].map((data,index) => ({data,index})).filter(({data}) =>
    normalize(data[language+1]).includes(query) || data[0].includes(query));
  const pages = Math.max(1, Math.ceil(matches.length/perPage));
  page = Math.min(page,pages-1);
  $('category-title').textContent = categories[category];
  $('lesson-note').textContent = notes[category][language] ?? notes[category][0];
  renderProgress();
  $('words').replaceChildren(...matches.slice(page*perPage,(page+1)*perPage).map(({index}) => rowFor(language,category,index)));
  if (!matches.length) $('words').append(element('div','empty','这个分类里没有匹配的单词。'));
  $('page-number').textContent = (page+1) + ' / ' + pages;
  $('previous').disabled = page === 0;
  $('next').disabled = page >= pages-1;
}
function renderLesson() {
  const lang = language;
  const isAlphabet = category === vocab.length;
  const lesson = grammar[lang];
  const entries = isAlphabet ? alphabet[lang] : [...lesson.rows, ...lesson.examples];
  const keys = entries.map((_,i) => 'lesson:' + [lang,category,i].join(':'));
  const progressLabel = element('span','progress');
  const updateProgress = () => {
    progressLabel.textContent = '已学 ' + keys.filter(key => learned.has(key)).length + ' / ' + keys.length;
  };
  function completion(index, row) {
    const key = keys[index];
    const labels = ['标为已学','取消已学'];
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
    group.append(term,action('audio','播放发音：'+word,() => speak(spoken,lang)));
    return group;
  }
  const head = element('div','panel-head');
  const copy = element('div');
  const title = isAlphabet ? (lang === 2 ? '平假名与片假名' : '字母表') : lesson.title;
  copy.append(element('h3','',title),element('p','',isAlphabet ? alphabetNotes[lang] : lesson.note));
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
  [...lesson.headings,'已学'].forEach(label => {
    const heading = element('th','',label);
    heading.scope = 'col';
    header.append(heading);
  });
  const body = table.createTBody();
  lesson.rows.forEach(([label,...forms],i) => {
    const row = body.insertRow();
    const heading = element('th','',label);
    heading.scope = 'row';
    row.append(heading);
    forms.forEach(form => {
      const cell = row.insertCell();
      form.split(' / ').forEach(word => cell.append(pronunciation(word)));
    });
    row.insertCell().append(completion(i,row));
  });
  scroll.append(table);
  panel.append(scroll,element('h3','grammar-examples-heading','例句'));
  lesson.examples.forEach(([sentence,translation,note],i) => {
    const row = element('div','grammar-example');
    const text = element('div');
    text.append(pronunciation(sentence),element('p','',translation),element('p','grammar-note',note));
    row.append(text,completion(lesson.rows.length+i,row));
    panel.append(row);
  });
}
function renderSaved() {
  $('saved').replaceChildren(...[...saved].reverse().map(key => key.split(':').map(Number))
    .filter(([lang,group,index]) => languages[lang] && vocab[group]?.[index]).map(values => rowFor(...values)));
  if (!$('saved').childElementCount) $('saved').append(element('div','empty','点击单词旁的书签，把想复习的词存到这里。'));
}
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
  $('study-title').textContent = languages[i][2] + ' · 基础学习';
  renderWords();
}
languages.forEach(([code,,name,native,letter,bg,fg],i) => {
  const button = element('button','language');
  button.type = 'button';
  button.style.setProperty('--chip',bg);
  button.style.setProperty('--letter',fg);
  const badge = element('span','letter',letter);
  badge.setAttribute('aria-hidden','true');
  const names = element('span');
  const endonym = element('small','',native);
  endonym.lang = code;
  names.append(element('strong','',name),endonym);
  button.append(badge,names);
  button.onclick = () => chooseLanguage(i);
  $('languages').append(button);
});
categories.forEach((name,i) => {
  const button = element('button','',name);
  button.type = 'button';
  const count = vocab[i]?.length;
  if (count) button.append(element('small','',count));
  button.onclick = () => { category = i; page = 0; renderWords(); };
  $('categories').append(button);
});
$('previous').onclick = () => { page--; renderWords(); };
$('next').onclick = () => { page++; renderWords(); };
$('search').oninput = () => { page = 0; renderWords(); };
function route() {
  const target = location.hash.slice(1);
  view = ['reading','review'].includes(target) ? target : 'study';
  document.querySelectorAll('.view').forEach(section => section.hidden = section.id !== view);
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === view) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  $('language-title').textContent = view === 'reading' ? '选择原文语言' : '选择语言';
  document.querySelector('.language-section').hidden = view === 'review';
  const headings = {
    study: ['今天，学一点新语言。','从字母、常用词汇和基础语法开始。'],
    reading: ['把文章，读成双语。','逐句对照原文和中文，点击高亮词汇查看释义。'],
    review: ['复习你收藏的单词。','四种语言的收藏都在这里。']
  };
  [$('title').textContent,$('subtitle').textContent] = headings[view];
  if (view === 'review') renderSaved();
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
      const terms = [...new Set(match.map(item => item.data[0]))].join('、');
      lookup.replaceChildren(element('strong','',exact),element('span','',terms),action('audio','播放发音',() => speak(exact,lang)));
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
    pair.append(original,element('div','',translations[i] || '此句暂无译文。'));
    return pair;
  }));
  $('results').hidden = false;
}
$('sample').onclick = () => {
  resetReading();
  const [text,translations] = samples[language];
  $('article').value = text;
  $('manual').value = translations;
  showPairs(text.split('\n'),translations.split('\n'),language);
};
async function translateSentence(sentence, lang) {
  if (new TextEncoder().encode(sentence).length > 500) return '';
  const query = new URLSearchParams({q:sentence,langpair:languages[lang][0]+'|zh-CN',mt:'1'});
  try {
    const response = await fetch('https://api.mymemory.translated.net/get?' + query, {signal:AbortSignal.timeout(12000)});
    if (!response.ok) return '';
    const data = await response.json();
    if (Number(data.responseStatus) !== 200 || typeof data.responseData?.translatedText !== 'string') return '';
    const translation = data.responseData.translatedText.trim();
    return /\p{Script=Han}/u.test(translation) && normalize(translation,lang) !== normalize(sentence,lang) ? translation : '';
  } catch { return ''; }
}
$('reader').onsubmit = async event => {
  event.preventDefault();
  resetReading();
  const current = readingRun;
  const lang = language;
  const raw = $('article').value.trim();
  const sentences = splitSentences(raw,lang);
  if (!sentences.length) { $('reading-status').textContent = '请输入原文。'; return; }
  const manual = $('manual').value.trim();
  if (manual) {
    const lines = manual.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (lines.length !== sentences.length) {
      $('reading-status').textContent = '已识别 ' + sentences.length + ' 句原文，请输入相同数量的中文译文，每句一行。';
      showPairs(sentences,[],lang);
      return;
    }
    showPairs(sentences,lines,lang);
    return;
  }
  $('translate').disabled = true;
  $('reading-status').textContent = '正在逐句翻译…';
  const translations = [];
  for (let i = 0; i < sentences.length; i += 5) {
    translations.push(...await Promise.all(sentences.slice(i,i+5).map(sentence => translateSentence(sentence,lang))));
    if (current !== readingRun) return;
    $('reading-status').textContent = '已处理 ' + translations.length + ' / ' + sentences.length + ' 句…';
  }
  $('translate').disabled = false;
  showPairs(sentences,translations,lang);
  const missing = translations.filter(text => !text).length;
  $('reading-status').textContent = missing ? missing + ' 句未取得中文译文。可以将长句分行后重试，或粘贴中文译文。已返回的译文由机器生成。' : '已生成机器译文，适合辅助理解原文。';
};
$('article').dir = 'auto';
$('article').addEventListener('input', () => {
  $('manual').value = '';
  resetReading();
});
$('manual').addEventListener('input',resetReading);
chooseLanguage(language);
route();

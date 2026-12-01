// Modern Standard Arabic readings with short vowels supplied and final case endings omitted.
const arabicReadings = [
  'ṣifr|wāḥid|ithnān|thalātha|arbaʿa|khamsa|sitta|sabʿa|thamāniya|tisʿa|ʿashara|aḥada ʿashar|ithnā ʿashar|thalāthata ʿashar|arbaʿata ʿashar|khamsata ʿashar|sittata ʿashar|sabʿata ʿashar|thamāniyata ʿashar|tisʿata ʿashar|ʿishrūn|thalāthūn|arbaʿūn|khamsūn|sittūn|sabʿūn|thamānūn|tisʿūn|miʾa|alf|ʿasharatu ālāf|miʾatu alf|milyūn|ʿasharatu malāyīn|miʾatu milyūn',
  'al-ithnayn|ath-thulāthāʾ|al-arbiʿāʾ|al-khamīs|al-jumʿa|as-sabt|al-aḥad',
  'kāna|imtalaka|faʿala|dhahaba|atā|naẓara|raʾā|istamaʿa|samiʿa|takallama|akhbara|saʾala|ajāba|ʿarafa|fahima|taʿallama|ʿallama|qaraʾa|kataba|akala|shariba|nāma|istayqaẓa|nahaḍa|mashā|rakaḍa|jalasa|waqafa|intaẓara|ʿamila|istarāḥa|laʿiba|ghannā|raqaṣa|ḍaḥika|bakā|aḥabba|kariha|arāda|ikhtāra|ishtarā|bāʿa|dafaʿa|aʿṭā|akhadha|talaqqā|arsala|aḥḍara|akhadha maʿahu|waḍaʿa|fataḥa|aghlaqa|badaʾa|anhā|istakhdama|baḥatha ʿan|wajada|faqada|nasiya|tadhakkara|fakkara|ṣaddaqa|amila|khaṭṭaṭa|qarrara|ḥāwala|sāʿada|ittaṣala|iltaqā|zāra|sāfara|ʿāda|dakhala|ghādara|waṣala|irtadā|ghayyara|ghasala|masaḥa|qaṭaʿa|ṭabakha|khabaza|dhāqa|shamma|sabaḥa|qāda|ṭāra|qafaza|tasallaqa|saqaṭa|dafaʿa|saḥaba|ramā|amsaka|banā|aṣlaḥa|rasama|iltaqaṭa ṣūra|ḥafiẓa|istawʿaba',
  'shakhṣ|bayt|māʾ|ṣadīq|kitāb|waqt|ʿāʾila|ab|umm|ṭifl|akh|ukht|ism|madrasa|muʿallim|ṭālib|lugha|kalima|jumla|suʾāl|jawāb|ʿamal|nuqūd|matjar|sūq|siʿr|ṭaʿām|aruzz maṭbūkh|khubz|laḥm|samak|bayḍa|ḥalīb|qahwa|shāy|tuffāḥa|khuḍrawāt|milḥ|sukkar|kūb|ṭabaq|ṭāwila|kursī|sarīr|ghurfa|bāb|nāfidha|miftāḥ|hātif maḥmūl|ḥāsūb|ṣūra|risāla|waraq|qalam|ḥaqība|malābis|ḥidhāʾ|yad|qadam|raʾs|ʿayn|udhun|fam|ṭabīb|mustashfā|dawāʾ|madīna|dawla|shāriʿ|ṭarīq|sayyāra|ḥāfila|qiṭār|ṭāʾira|maṭār|maḥaṭṭa|tadhkira|kharīṭa|ḥadīqa ʿāmma|baḥr|jabal|nahr|shajara|zahra|kalb|qiṭṭ|ṭāʾir|shams|qamar|maṭar|thalj|rīḥ|yawm|layl|ṣabāḥ|sāʿa|daqīqa|shahr|sana|faṣl|mawz|burtuqāl|ʿinab|farāwla|biṭṭīkh|kummathrā|khawkh|mānjū|anānās|laymūn|karaz|kīwī|tūt azraq|rummān|tamr|ṭamāṭim|baṭāṭis|jazar|baṣal|thūm|khiyār|malfūf|khass|sabānikh|bādhinjān|burūkulī|yaqṭīn|dhura|filfil ḥulw|fijl abyaḍ|mumarriḍ|muhandis|mubarmij|ṭabbākh|sāʾiq|shurṭī|rajul iṭfāʾ|muḥāmin|ṣaḥafī|muṣammim|mutarjim taḥrīrī|ṭabīb asnān|ṣaydalī|muzāriʿ|muḥāsib|muṣawwir|ṭayyār|kahrabāʾī',
  'kabīr|ṣaghīr|jayyid|sayyiʾ|jadīd|qadīm|shābb|musinn|ṭawīl|qaṣīr|ʿālin|munkhafiḍ|wāsiʿ|ḍayyiq|samīk|raqīq|thaqīl|khafīf|sarīʿ|baṭīʾ|sākhin|bārid|dāfiʾ|muʿtadil al-burūda|jāff|raṭb|naẓīf|muttasikh|mumtaliʾ|fārigh|nāʿim|ṣulb|ḥulw|ḥāmiḍ|murr|māliḥ|ḥārr|ladhīdh|ṭāzaj|ghālin|rakhīṣ|sahl|ṣaʿb|basīṭ|muʿaqqad|muhimm|ḍarūrī|mufīd|mumkin|mustaḥīl|ṣaḥīḥ|khāṭiʾ|mumāthil|mukhtalif|ʿādī|khāṣṣ|hādiʾ|ṣākhib|muḍīʾ|muẓlim|aḥmar|azraq|akhḍar|aṣfar|aswad|abyaḍ|ramādī|mustadīr|murabbaʿ|mustaqīm|munḥanin|ʿamīq|ḍaḥl|qarīb|baʿīd|mubakkir|mutaʾakhkhir|saʿīd|ḥazīn|ghāḍib|mutawattir|hādiʾ|mutʿab|mashghūl|mutafarrigh|salīm|marīḍ|qawiyy|ḍaʿīf|jamīl|laṭīf|ṭayyib|muhadhdhab|ṣādiq|shujāʿ|ḥadhir|āmin|khaṭīr|mumtiʿ|mumill',
  null,null,
  'marḥaban|ṣabāḥ al-khayr|masāʾ al-khayr|maʿa as-salāma|ilā al-liqāʾ|kayfa ḥāluka?|anā bikhayr, shukran|min faḍlika|shukran|ʿafwan|ʿudhran|āsif|biṭ-ṭabʿ|lā mushkila|lā baʾs|fahimtu|lam afham|hal yumkinuka an tuʿīda dhālika?|takallam bibuṭʾ akthar, min faḍlika|laḥẓa min faḍlika|mādhā yaʿnī hādhā?|hal yumkinuka musāʿadatī?|hal tatakallamu al-inglīziyya?|ayna al-ḥammām?|kam siʿru hādhā?|urīdu hādhā min faḍlika|kūb māʾ min faḍlika|al-ḥisāb min faḍlika|lā aʿrif|iʿtani binafsika'
].map(group => group?.split('|'));

const russianLatin = {
  а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ё:'yo', ж:'zh', з:'z', и:'i', й:'y',
  к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t', у:'u', ф:'f',
  х:'kh', ц:'ts', ч:'ch', ш:'sh', щ:'shch', ъ:'ʺ', ы:'y', ь:'ʹ', э:'e', ю:'yu', я:'ya'
};
function romanizeRussian(text) {
  return text.replace(/[а-яё]/gi,(letter,index) => {
    const lower = letter.toLowerCase();
    const previous = text[index-1] ?? '';
    const initialE = lower === 'е' && !/[бвгджзклмнпрстфхцчшщи]/i.test(previous);
    const latin = initialE ? 'ye' : russianLatin[lower];
    return letter === lower ? latin : latin[0].toUpperCase()+latin.slice(1);
  });
}

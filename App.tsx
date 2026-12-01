import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, Leaf, Mountain, Sprout, TreePine } from 'lucide-react';

type Stage = { title: string; subtitle: string; icon: typeof Leaf; color: string };
const soilParts = [
  { name: 'فتات الصخور', emoji: '🪨', color: '#a98b70', detail: 'قطع صغيرة من الصخور تفتتت بفعل الماء والرياح وتغيرات الطقس، وتكوّن جزءًا من التربة.' },
  { name: 'الماء', emoji: '💧', color: '#6aa9d6', detail: 'يوجد الماء بين حبيبات التربة، وتمتصه جذور النباتات لتساعدها على النمو.' },
  { name: 'الهواء', emoji: '💨', color: '#8bb9b0', detail: 'توجد فراغات صغيرة بين حبيبات التربة تحتوي على الهواء، وتحتاج إليه الجذور والكائنات الحية.' },
  { name: 'الدبال', emoji: '🍂', color: '#8b6848', detail: 'مادة داكنة تتكوّن من بقايا النباتات والحيوانات بعد تحللها، وتساعد على زيادة خصوبة التربة.' },
  { name: 'كائنات حية', emoji: '🪱', color: '#79a66a', detail: 'تعيش في التربة كائنات مثل ديدان الأرض، وتساعد في تفكيك البقايا وتهوية التربة.' },
];

const stages: Stage[] = [
  { title: 'بوابة المغامرة', subtitle: 'نستعد لاكتشاف عالم التربة', icon: Compass, color: '#d99b42' },
  { title: 'ما التربة؟', subtitle: 'نتعرف إلى التربة من حولنا', icon: Mountain, color: '#9b704b' },
  { title: 'نطاقات التربة', subtitle: 'نكتشف طبقات التربة', icon: LayersIcon, color: '#b77b4c' },
  { title: 'مكونات التربة', subtitle: 'ماذا يوجد داخل التربة؟', icon: Sprout, color: '#5d9669' },
  { title: 'أهمية التربة', subtitle: 'كيف تساعدنا التربة؟', icon: TreePine, color: '#4c8c65' },
  { title: 'تحدي المستكشف', subtitle: 'نراجع ما تعلمناه', icon: BookOpen, color: '#d18a43' },
];
function LayersIcon(props: React.ComponentProps<typeof Mountain>) { return <Mountain {...props} />; }

const quizQuestions = [
  { q: 'ما التربة؟', opts: ['طبقة تغطي سطح الأرض وتعيش فيها كائنات حية', 'ماء فقط', 'صخور كبيرة فقط'], a: 0, why: 'التربة طبقة من مواد مختلفة تغطي جزءًا كبيرًا من سطح الأرض.' },
  { q: 'أي مما يأتي يُعد من مكونات التربة؟', opts: ['الزجاج', 'الدبال', 'البلاستيك'], a: 1, why: 'الدبال من مكونات التربة، ويتكون من بقايا الكائنات الحية بعد تحللها.' },
  { q: 'كيف يتكون الدبال؟', opts: ['من ذوبان الصخور فقط', 'من تبخر الماء', 'من تحلل بقايا النباتات والحيوانات'], a: 2, why: 'تتحلل بقايا الكائنات الحية وتُسهم في تكوين الدبال.' },
  { q: 'ما فائدة الماء الموجود في التربة؟', opts: ['يساعد النباتات على النمو', 'يمنع نمو الجذور', 'يحول التربة إلى هواء'], a: 0, why: 'تمتص جذور النباتات الماء الموجود بين حبيبات التربة.' },
  { q: 'لماذا تحتاج جذور النباتات إلى الهواء في التربة؟', opts: ['لتغيير لونها', 'للتنفس', 'لإنتاج الصخور'], a: 1, why: 'تحتاج الجذور والكائنات الحية إلى الهواء الموجود في الفراغات بين الحبيبات.' },
  { q: 'أي الكائنات الآتية يعيش في التربة ويساعد على تهويتها؟', opts: ['الفراشة', 'السمكة', 'دودة الأرض'], a: 2, why: 'تتحرك ديدان الأرض داخل التربة فتُسهم في تهويتها.' },
  { q: 'ما دور فتات الصخور في التربة؟', opts: ['يُكوّن جزءًا من التربة', 'يمنع وجود الماء تمامًا', 'يتحول إلى نبات'], a: 0, why: 'تفتت الصخور بفعل عوامل الطبيعة، ويصبح الفتات جزءًا من التربة.' },
  { q: 'كيف تساعد الأشجار على حماية التربة؟', opts: ['تجعلها مكشوفة', 'تساعد جذورها على تثبيتها', 'تزيل الدبال منها'], a: 1, why: 'تثبت الجذور التربة وتقلل انجرافها بفعل الماء والرياح.' },
  { q: 'ماذا قد يحدث للتربة عند إزالة الغطاء النباتي؟', opts: ['تزداد حمايتها دائمًا', 'تتحول إلى ماء', 'تصبح أكثر عرضة للانجراف'], a: 2, why: 'عند إزالة النباتات تفقد التربة جزءًا من الحماية التي توفرها الجذور والغطاء النباتي.' },
  { q: 'أي تصرف يساعد في المحافظة على التربة؟', opts: ['زراعة النباتات والمحافظة عليها', 'قطع الأشجار دون حاجة', 'ترك التربة معرضة للانجراف'], a: 0, why: 'زراعة النباتات والمحافظة على الغطاء النباتي من طرق حماية التربة.' },
];

function SoilScene() {
  return <div className="scene" aria-label="رسم توضيحي لشجرة وطبقات التربة">
    <svg viewBox="0 0 620 360" role="img" aria-hidden="true">
      <circle cx="500" cy="58" r="35" fill="#f6d77c" opacity=".9" />
      <path d="M0 148 Q120 115 240 146 T480 138 T620 143 V360 H0Z" fill="#77a96e" />
      <path d="M0 175 Q130 153 250 173 T480 166 T620 170 V360 H0Z" fill="#79543c" />
      <path d="M0 235 Q150 215 310 239 T620 229 V360 H0Z" fill="#a8784c" />
      <path d="M0 294 Q140 279 300 300 T620 290 V360 H0Z" fill="#d0a16a" />
      <path d="M286 173 C285 135 286 98 298 58 L320 58 C313 101 317 137 326 174Z" fill="#795137" />
      <path d="M305 105 C260 82 248 48 268 25 C292 20 310 43 311 72 C319 36 347 18 369 32 C383 62 355 91 319 109Z" fill="#397b50" />
      <path d="M305 83 C274 57 285 24 310 17 C337 26 340 55 319 85Z" fill="#57965d" />
      <path d="M302 173 Q263 192 245 216 M311 174 Q348 196 365 221 M304 175 Q298 209 287 229" stroke="#e6c18b" strokeWidth="6" fill="none" strokeLinecap="round" />
      {[[85,205],[155,260],[420,205],[510,265],[390,310],[205,320],[555,220]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="10" ry="5" fill="#e5c18e" opacity=".8"/>)}
      <path d="M90 144 q-10 -23 5 -32 q17 7 6 31 M525 151 q-9 -22 6 -32 q16 9 4 32" fill="#4d8c58" />
      <path d="M82 150 l15 -26 M520 157 l17 -27" stroke="#4b7448" strokeWidth="4" />
      <g fill="#f1d8a6"><circle cx="145" cy="190" r="4"/><circle cx="455" cy="246" r="5"/><circle cx="350" cy="280" r="4"/><circle cx="230" cy="245" r="3"/></g>
    </svg>
    <div className="soil-label label-top">سطح الأرض</div><div className="soil-label label-mid">طبقات التربة</div>
  </div>;
}

export default function App() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [selectedPart, setSelectedPart] = useState(0);
  const [activityAnswers, setActivityAnswers] = useState<Record<number, number>>({});
  const [activityChecked, setActivityChecked] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const percent = Math.round(((active + 1) / stages.length) * 100);
  const go = (index: number) => { setActive(Math.max(0, Math.min(stages.length - 1, index))); setStarted(true); };
  const CurrentIcon = stages[active].icon;
  return <main className="app-shell">
    <header className="topbar"><div className="brand"><span className="brand-mark"><Leaf size={22}/></span><span>رحلة المستكشف الصغير</span></div><span className="unit-tag">العلوم · عالم التربة</span><span className="teacher-tag">إعداد وتقديم: معلم مصطفى محمد</span></header>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><Sprout size={17}/> رحلة علمية تفاعلية</div>
        <h1>مغامرتنا داخل<br/><em>عالم التربة</em></h1>
        <p className="intro">هل تساءلت يومًا ماذا يوجد تحت أقدامنا؟ هيا ننطلق في رحلة ممتعة لنتعرف إلى التربة وأسرارها!</p>
        <div className="hero-actions"><button className="primary" onClick={() => {setStarted(true); go(active === 0 ? 1 : active);}}>{started ? 'متابعة الرحلة' : 'ابدأ المغامرة'} <ArrowLeft size={19}/></button><span className="duration">٦ محطات · تعلم واكتشاف</span></div>
      </div>
      <SoilScene />
    </section>
    <section className="journey-card">
      <div className="journey-heading"><div><span className="section-kicker">خريطة الرحلة</span><h2>محطات الاستكشاف</h2></div><div className="progress-number">{active + 1}<small> / 6</small></div></div>
      <div className="progress-track"><div className="progress-fill" style={{width:`${percent}%`}}/></div>
      <div className="progress-caption"><span>تقدمك في الرحلة</span><strong>{percent}%</strong></div>
      <div className="stage-grid">{stages.map((stage,index)=>{const Icon=stage.icon;return <button key={stage.title} className={`stage ${active===index?'selected':''} ${index<active?'done':''}`} onClick={()=>go(index)}>
        <span className="stage-icon" style={{'--stage-color':stage.color} as React.CSSProperties}>{index<active?<Check size={23}/>:<Icon size={23}/>}</span><span className="stage-text"><b>{stage.title}</b><small>{stage.subtitle}</small></span><span className="stage-index">{String(index+1).padStart(2,'0')}</span>
      </button>})}</div>
      <div className="current-panel"><div className="current-icon"><CurrentIcon size={25}/></div><div className="current-text"><small>أنت الآن في</small><b>{stages[active].title}</b><span>{stages[active].subtitle}</span></div><div className="panel-actions"><button className="circle-btn" aria-label="السابق" disabled={active===0} onClick={()=>go(active-1)}><ArrowRight size={19}/></button><button className="next-btn" onClick={()=>go(active===stages.length-1?0:active+1)}>{active===stages.length-1?'العودة للبداية':'المحطة التالية'} <ArrowLeft size={17}/></button></div></div>
    </section>
    <section className="explore-card">
      <div className="explore-heading"><span className="section-kicker">مختبر المستكشف</span><h2>اضغط على مكوّن لتكتشف سرّه</h2><p>ليست التربة ترابًا فقط؛ فهي عالم مليء بعناصر مختلفة.</p></div>
      <div className="part-layout">
        <div className="part-buttons">{soilParts.map((part,index)=><button key={part.name} className={`part-button ${selectedPart===index?'active':''}`} onClick={()=>setSelectedPart(index)}><span>{part.emoji}</span><b>{part.name}</b><small>{selectedPart===index?'تم الاختيار':'اضغط للاستكشاف'}</small></button>)}</div>
        <div className="part-detail" aria-live="polite"><div className="part-emoji">{soilParts[selectedPart].emoji}</div><span className="detail-label">اكتشاف جديد</span><h3>{soilParts[selectedPart].name}</h3><p>{soilParts[selectedPart].detail}</p><div className="discovery-tip">💡 <b>فكّر:</b> ماذا قد يحدث للنبات إذا لم يحصل على هذا المكوّن؟</div></div>
      </div>
      <div className="explore-note">جرّب الضغط على المكوّنات الخمسة واحدًا بعد الآخر لتتعرف إلى دور كل منها.</div>
    </section>
    <section className="activity-card">
      <div className="activity-heading"><span className="section-kicker">المرحلة الثالثة · هيا نطبّق</span><h2>مهمّة حماة التربة</h2><p>اقرأ الموقف، ثم اختر التصرف أو النتيجة الصحيحة. يمكنك تغيير إجابتك قبل التصحيح.</p></div>
      <div className="activity-grid">
        {[
          {q:'لاحظتَ أوراقًا نباتية متساقطة على سطح التربة. ماذا يمكن أن يحدث لها مع مرور الوقت؟',opts:['تتحول إلى دبال بعد تحللها','تتحول إلى قطع صخرية','تختفي دون أي أثر'],a:0,why:'تتحلل بقايا النباتات، وتُسهم في تكوين الدبال الذي يزيد خصوبة التربة.'},
          {q:'أراد شخص حماية تربة حديقة من الانجراف. أي تصرف يساعده؟',opts:['إزالة جميع النباتات','زراعة الأشجار والنباتات','ترك التربة مكشوفة'],a:1,why:'تساعد جذور النباتات على تثبيت التربة، كما يخفف الغطاء النباتي تأثير الرياح والماء.'},
          {q:'وجدت دودة أرض داخل التربة. ما الفائدة التي تقدمها؟',opts:['تمنع وصول الماء للتربة','تساعد على تهوية التربة وتفكيك البقايا','تحول التربة إلى صخور'],a:1,why:'تتحرك ديدان الأرض داخل التربة فتسهم في تهويتها، كما تساعد في تفكيك المواد العضوية.'},
          {q:'أي مجموعة تمثل بعض مكونات التربة؟',opts:['الماء والهواء والدبال وفتات الصخور','الزجاج والبلاستيك والحديد فقط','الماء فقط'],a:0,why:'تتكون التربة من مكونات متعددة، منها فتات الصخور والماء والهواء والدبال وكائنات حية.'}
        ].map((item,i)=><article className="activity-question" key={i}>
          <div className="question-top"><span>المهمة {i+1}</span><b>{['🍂','🌳','🪱','🔎'][i]}</b></div>
          <h3>{item.q}</h3>
          <div className="answer-options">{item.opts.map((opt,j)=><button key={j} className={`answer-option ${activityAnswers[i]===j?'chosen':''} ${activityChecked&&j===item.a?'correct':''} ${activityChecked&&activityAnswers[i]===j&&j!==item.a?'wrong':''}`} onClick={()=>{if(!activityChecked)setActivityAnswers(prev=>({...prev,[i]:j}));}} disabled={activityChecked}>
            <span className="option-letter">{['أ','ب','ج'][j]}</span>{opt}
          </button>)}</div>
          {activityChecked&&<div className={`answer-feedback ${activityAnswers[i]===item.a?'good':'try-again'}`}><b>{activityAnswers[i]===item.a?'أحسنت! إجابة صحيحة':'لنراجع المعلومة'}</b><span>{item.why}</span></div>}
        </article>)}
      </div>
      <div className="activity-controls"><span className="activity-progress">أجبت عن {Object.keys(activityAnswers).length} من 4 أسئلة</span>
        {!activityChecked?<button className="primary" disabled={Object.keys(activityAnswers).length!==4} onClick={()=>setActivityChecked(true)}>صحّح إجاباتي <ArrowLeft size={18}/></button>:<><strong className="activity-score">نتيجتك: { [0,1,2,3].filter(i=>activityAnswers[i]===[0,1,1,0][i]).length} من 4</strong><button className="next-btn" onClick={()=>{setActivityAnswers({});setActivityChecked(false);}}>إعادة النشاط ↻</button></>}
      </div>
    </section>
    <section className="quiz-card">
      <div className="quiz-heading"><span className="section-kicker">المرحلة الرابعة · الاختبار الختامي</span><h2>اختبر معلوماتك يا مستكشف التربة! 🏆</h2><p>أجب عن الأسئلة العشرة، ثم اضغط على «إنهاء الاختبار» لمعرفة نتيجتك والتعرّف إلى الإجابات الصحيحة.</p></div>
      <label className="student-name">اسم الطالب <input value={studentName} onChange={e=>setStudentName(e.target.value)} placeholder="اكتب اسمك هنا" disabled={quizSubmitted}/></label>
      <div className="quiz-progress-row"><span>تمت الإجابة عن {Object.keys(quizAnswers).length} من {quizQuestions.length} أسئلة</span><span>{Math.round(Object.keys(quizAnswers).length/quizQuestions.length*100)}%</span></div>
      <div className="quiz-progress"><div style={{width:`${Object.keys(quizAnswers).length/quizQuestions.length*100}%`}}/></div>
      <div className="quiz-grid">{quizQuestions.map((item,i)=><article className="quiz-question" key={i}>
        <div className="quiz-number">السؤال {i+1} من 10</div><h3>{item.q}</h3>
        <div className="answer-options">{item.opts.map((opt,j)=><button key={j} disabled={quizSubmitted} className={`answer-option ${quizAnswers[i]===j?'chosen':''} ${quizSubmitted&&j===item.a?'correct':''} ${quizSubmitted&&quizAnswers[i]===j&&j!==item.a?'wrong':''}`} onClick={()=>setQuizAnswers(prev=>({...prev,[i]:j}))}><span className="option-letter">{['أ','ب','ج'][j]}</span>{opt}</button>)}</div>
        {quizSubmitted&&<div className={`answer-feedback ${quizAnswers[i]===item.a?'good':'try-again'}`}><b>{quizAnswers[i]===item.a?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+['أ','ب','ج'][item.a]}</b><span>{item.why}</span></div>}
      </article>)}</div>
      <div className="quiz-controls">{!quizSubmitted?<><span>تأكد من إجابتك عن جميع الأسئلة قبل الإنهاء.</span><button className="primary" disabled={Object.keys(quizAnswers).length!==quizQuestions.length||!studentName.trim()} onClick={()=>setQuizSubmitted(true)}>إنهاء الاختبار وعرض النتيجة <Check size={18}/></button></>:<><div className="quiz-result"><span>نتيجة {studentName.trim()}</span><strong>{quizQuestions.filter((q,i)=>quizAnswers[i]===q.a).length} / 10</strong><b>{quizQuestions.filter((q,i)=>quizAnswers[i]===q.a).length>=8?'ممتاز! أنت مستكشف متميز 🌟':quizQuestions.filter((q,i)=>quizAnswers[i]===q.a).length>=5?'أحسنت! واصل التعلم 🌱':'محاولة جيدة! راجع الشرح وحاول مرة أخرى 💪'}</b></div><button className="next-btn" onClick={()=>{setQuizAnswers({});setQuizSubmitted(false);setStudentName('');}}>إعادة الاختبار ↻</button></>}</div>
    </section>
    <footer><span>🌱</span> كل اكتشاف صغير يقودنا إلى معرفة أكبر <span>🌱</span><div className="teacher-credit">إعداد وتقديم: معلم مصطفى محمد</div></footer>
  </main>;
}

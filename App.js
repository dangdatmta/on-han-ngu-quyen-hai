import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import HanziWriter from 'hanzi-writer';
import { lessons } from './curriculum';
import './style.css';

const storageKey = 'on-han-ngu-progress-v1';
const kinds = ['Từ mới', 'Cấu trúc', 'Bài khóa'];
const intervals = [1, 3, 7, 14, 30, 60];
const allCards = lessons.flatMap(lesson => lesson.cards);
const characters = value => [...new Set(value.match(/\p{Script=Han}/gu) ?? [])];

function loadProgress() {
  try { return JSON.parse(window.localStorage.getItem(storageKey)) ?? {}; }
  catch { return {}; }
}

function Writer({ character }) {
  const target = useRef(null);
  const writerRef = useRef(null);
  const [status, setStatus] = useState('Đang tải thứ tự nét…');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const host = target.current;
    setStatus('Đang tải thứ tự nét…');
    setReady(false);
    const writer = HanziWriter.create(host, character, {
      width: 220, height: 220, padding: 15, showCharacter: false,
      showOutline: true, strokeColor: '#1a4639', drawingColor: '#af653c',
      charDataLoader: (char, complete, fail) => {
        fetch('/strokes/' + encodeURIComponent(char) + '.json')
          .then(response => {
            if (!response.ok) throw new Error('Missing character');
            return response.json();
          })
          .then(complete, fail);
      },
      onLoadCharDataSuccess: data => {
        if (!active) return;
        setReady(true);
        setStatus(data.strokes.length + ' nét');
        writer.showCharacter();
      },
      onLoadCharDataError: () => {
        if (active) setStatus('Chưa có dữ liệu nét cho chữ này.');
      },
    });
    writerRef.current = writer;
    return () => {
      active = false;
      writer.cancelQuiz();
      host.replaceChildren();
      writerRef.current = null;
    };
  }, [character]);

  return <div className="writer-panel">
    <div className="writing-grid" ref={target} aria-label={'Ô luyện chữ ' + character} />
    <p className="quiet" role="status">{status}</p>
    <div className="actions centered">
      <button disabled={!ready} className="primary" onClick={() => {
        writerRef.current.cancelQuiz();
        writerRef.current.animateCharacter();
      }}>Xem thứ tự nét</button>
      <button disabled={!ready} onClick={() => {
        setStatus('Viết theo thứ tự nét trong ô.');
        writerRef.current.quiz({ onComplete: () => setStatus('Đã viết xong chữ ' + character) });
      }}>Tập viết</button>
    </div>
  </div>;
}

function Pronunciation({ cardId }) {
  const player = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = player.current;
    return () => audio.pause();
  }, []);

  function play() {
    const audio = player.current;
    setHasError(false);
    if (audio.currentTime > 0) audio.currentTime = 0;
    audio.play().catch(error => {
      if (error.name !== 'AbortError' && player.current === audio) setHasError(true);
    });
  }

  return <div className="pronunciation">
    <audio ref={player} preload="none" src={'/audio/' + cardId + '.mp3'} />
    <button type="button" onClick={play}>Nghe phát âm</button>
    {hasError && <span className="quiet" role="status">Chưa phát được âm thanh. Hãy thử lại.</span>}
  </div>;
}

function SourceReader({ lesson }) {
  const last = lessons.find(item => item.number === lesson.number + 1)?.page ?? 233;
  const [page, setPage] = useState(lesson.page);
  const [body, setBody] = useState('');
  useEffect(() => {
    const request = new AbortController();
    setBody('');
    fetch('/ocr/' + page + '.txt', { signal: request.signal })
      .then(response => {
        if (!response.ok || !response.headers.get('content-type')?.startsWith('text/plain')) throw new Error();
        return response.text();
      })
      .then(setBody)
      .catch(error => { if (error.name !== 'AbortError') setBody('Trang này chưa có bản OCR.'); });
    return () => request.abort();
  }, [page]);

  return <div className="source">
    <p className="quiet">Văn bản OCR tự động. Dấu thanh và thứ tự cột có thể sai. Dùng số trang để đối chiếu PDF gốc.</p>
    <div className="actions">
      <button disabled={page === lesson.page} onClick={() => setPage(page - 1)}>Trang trước</button>
      <label>Trang PDF <select value={page} onChange={event => setPage(Number(event.target.value))}>
        {Array.from({ length: last - lesson.page }, (_, index) => lesson.page + index).map(item =>
          <option key={item} value={item}>{item}</option>)}
      </select></label>
      <button disabled={page === last - 1} onClick={() => setPage(page + 1)}>Trang sau</button>
    </div>
    <pre>{body || 'Đang tải trang…'}</pre>
  </div>;
}

export default function App() {
  const [lesson, setLesson] = useState(lessons[0]);
  const [progress, setProgress] = useState(loadProgress);
  const [screen, setScreen] = useState('Ôn tập');
  const [kind, setKind] = useState(kinds[0]);
  const [session, setSession] = useState(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selectedChar, setSelectedChar] = useState('');
  const [storageError, setStorageError] = useState(false);
  const [clock, setClock] = useState(Date.now);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem(storageKey, JSON.stringify(progress)); }
    catch { setStorageError(true); }
  }, [progress]);

  const completed = allCards.filter(card => progress[card.id]).length;
  const percent = Math.round(completed / allCards.length * 100);
  const isDue = card => !progress[card.id] || progress[card.id].due <= clock;
  const due = allCards.filter(isDue).length;
  const dueLesson = lesson.cards.filter(isDue).length;
  const finishedLesson = lesson.cards.filter(card => progress[card.id]).length;
  const queue = lesson.cards.filter(card => card.kind === kind);
  const stack = session ?? queue;
  const card = stack[index];
  const writingChars = characters(lesson.cards.filter(item => item.kind === 'Từ mới').map(item => item.front).join(''));
  const currentChar = writingChars.includes(selectedChar) ? selectedChar : writingChars[0];

  function reset(nextSession = null) {
    setSession(nextSession);
    setIndex(0);
    setRevealed(false);
  }

  function selectLesson(item) {
    setLesson(item);
    setKind(kinds[0]);
    setScreen('Ôn tập');
    reset();
    if (window.innerWidth < 760) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function grade(rating) {
    const previous = progress[card.id]?.level ?? 0;
    const level = rating === 'Nhớ' ? Math.min(previous + 1, intervals.length) : rating === 'Khó' ? Math.max(1, previous - 1) : 0;
    const next = new Date();
    if (rating === 'Quên') next.setMinutes(next.getMinutes() + 10);
    else next.setDate(next.getDate() + (rating === 'Khó' ? 1 : intervals[level - 1]));
    setProgress(old => ({ ...old, [card.id]: { level, due: next.getTime() } }));
    setRevealed(false);
    setIndex(index + 1);
  }

  return <View style={{ width: '100%', minWidth: 0, minHeight: '100vh' }}>
    <div className="shell">
      <aside className="sidebar" aria-label="Lộ trình">
        <div className="brand"><span className="seal" aria-hidden="true">汉</span><div><strong>Ôn Hán ngữ</strong><small>Giáo trình · Quyển 2</small></div></div>
        <nav aria-label="Bài học">
          <p className="nav-label">Lộ trình</p>
          {lessons.map(item => {
            const done = item.cards.filter(entry => progress[entry.id]).length;
            return <button className={'lesson-link' + (item.number === lesson.number ? ' current' : '')}
              key={item.number} aria-current={item.number === lesson.number ? 'true' : undefined} onClick={() => selectLesson(item)}>
              <span className="lesson-number">{item.number}</span><span>{item.topic}</span>
              {done === item.cards.length && <span aria-label="Đã ôn hết">✓</span>}
            </button>;
          })}
        </nav>
      </aside>

      <main>
        <div className="mobile-brand"><span className="seal" aria-hidden="true">汉</span><strong>Ôn Hán ngữ</strong></div>
        <label className="mobile-lessons">Chọn bài học
          <select value={lesson.number} onChange={event => selectLesson(lessons.find(item => item.number === Number(event.target.value)))}>
            {lessons.map(item => <option key={item.number} value={item.number}>Bài {item.number} · {item.topic}</option>)}
          </select>
        </label>
        <section className="hero">
          <div>
            <p className="eyebrow">Bài {lesson.number} · PDF tr. {lesson.page}</p>
            <h1 lang="zh-Hans">{lesson.title}</h1>
            <p>{lesson.topic}</p>
          </div>
          <span className="hero-character" aria-hidden="true">习</span>
        </section>
        <div className="stats">
          <section className="stat">
            <span>Toàn giáo trình</span><strong>{percent}%</strong>
            <progress aria-label="Tiến độ toàn giáo trình" value={completed} max={allCards.length} />
            <small>{completed}/{allCards.length} mục đã ôn</small>
          </section>
          <section className="stat">
            <span>Bài {lesson.number}</span><strong>{finishedLesson}/{lesson.cards.length}</strong>
            <progress aria-label="Tiến độ bài hiện tại" value={finishedLesson} max={lesson.cards.length} />
            <small>Mục đã ôn</small>
          </section>
          <section className="stat">
            <span>Cần ôn</span><strong>{due}</strong><small>{dueLesson} mục trong bài này</small>
            <button className="text-button" onClick={() => { setScreen('Ôn tập'); reset(lesson.cards.filter(isDue)); }}>Ôn các mục trong bài</button>
          </section>
        </div>
        {storageError && <p role="status">Trình duyệt đang chặn lưu tiến độ. Hãy kiểm tra cài đặt lưu dữ liệu trang web.</p>}
        <div className="tabs" aria-label="Chế độ học">
          {['Ôn tập', 'Luyện nét', 'Đọc giáo trình'].map(tab =>
            <button key={tab} aria-pressed={screen === tab} onClick={() => setScreen(tab)}>{tab}</button>)}
        </div>
        {screen === 'Ôn tập' && <section className="panel">
          <div className="panel-header"><h2>Flashcard</h2><span className="quiet">{card ? index + 1 : stack.length}/{stack.length}</span></div>
          <div className="filters" aria-label="Loại thẻ">
            {kinds.map(item => <button key={item} aria-pressed={!session && kind === item}
              onClick={() => { setKind(item); reset(); }}>{item}</button>)}
            {session && <span className="quiet">Các mục cần ôn</span>}
          </div>
          {card ? <>
            <button className="flashcard" onClick={() => setRevealed(!revealed)} aria-expanded={revealed}>
              <span className="eyebrow">{card.kind}</span>
              <strong className={card.kind === 'Cấu trúc' ? 'grammar' : ''}>{card.front}</strong>
              {revealed ? <span className="answer">
                {card.example && <span lang="zh-Hans">{card.example}</span>}
                <span className="pinyin" lang="zh-Latn-pinyin">{card.pinyin}</span>
                <span>{card.back}</span>
              </span> : <span className="quiet">Lật thẻ để xem pinyin và nghĩa</span>}
            </button>
            <div className="actions review">
              <Pronunciation key={card.id} cardId={card.id} />
              {revealed ? ['Quên', 'Khó', 'Nhớ'].map(rating => <button key={rating}
                className={rating === 'Nhớ' ? 'primary' : ''} onClick={() => grade(rating)}>{rating}</button>) :
                <button className="primary" onClick={() => setRevealed(true)}>Lật thẻ</button>}
            </div>
          </> : <div className="empty"><h3>{stack.length ? 'Đã ôn xong lượt này' : 'Bài này đã hết mục cần ôn'}</h3>
            <button onClick={() => reset()}>Xem lại bộ thẻ</button></div>}
        </section>}
        {screen === 'Luyện nét' && <section className="panel">
          <div className="panel-header"><h2>Luyện viết chữ Hán</h2></div>
          <div className="character-list" aria-label="Chọn chữ Hán">{writingChars.map(char =>
            <button key={char} lang="zh-Hans" aria-pressed={currentChar === char}
              onClick={() => setSelectedChar(char)}>{char}</button>)}</div>
          <Writer character={currentChar} />
        </section>}
        {screen === 'Đọc giáo trình' && <section className="panel">
          <div className="panel-header"><h2>Bản đọc từ PDF</h2></div>
          <SourceReader key={lesson.number} lesson={lesson} />
        </section>}
        <footer>Tiến độ được lưu trên trình duyệt đang dùng.</footer>
      </main>
    </div>
  </View>;
}

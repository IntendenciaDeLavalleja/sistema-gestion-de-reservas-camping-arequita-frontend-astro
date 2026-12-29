import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { useStore } from '@nanostores/react';
import { ArrowLeft, ArrowRight, Megaphone } from 'lucide-react';
import { fetchNews, type CampingNews, type NewsOperation } from '../lib/campingApi';
import { $language } from '../stores/language';
import '../styles/news.css';

const copy = {
  es: { label: 'Novedad del camping', read: 'Leer más', back: 'Volver al inicio', empty: 'No hay novedades publicadas.', loading: 'Cargando la novedad…', error: 'No pudimos cargar la novedad.', retry: 'Volver a intentar' },
  pt: { label: 'Novidade do camping', read: 'Saiba mais', back: 'Voltar ao início', empty: 'Não há novidades publicadas.', loading: 'Carregando a novidade…', error: 'Não foi possível carregar a novidade.', retry: 'Tentar novamente' },
  en: { label: 'Campsite news', read: 'Read more', back: 'Back to home', empty: 'There are no current announcements.', loading: 'Loading…', error: 'Could not load this announcement.', retry: 'Try again' },
  zh: { label: '营地动态', read: '了解更多', back: '返回首页', empty: '暂无最新消息。', loading: '正在加载…', error: '未能加载此消息。', retry: '重试' },
};

function banner(news: CampingNews) {
  return (
    <picture className="camp-news-image">
      <source media="(max-width: 767px)" srcSet={news.mobile_url} width="800" height="400" />
      <img src={news.desktop_url} width="1920" height="480" alt="" decoding="async" />
    </picture>
  );
}

// Quill guarda el formato de bloque en el salto de línea que lo termina.
// React escapa el texto, sin interpretar HTML del editor.
function richText(ops: NewsOperation[]) {
  const blocks: ReactNode[] = [];
  let line: ReactNode[] = [];
  let list: ReactNode[] = [];
  let kind: 'ul' | 'ol' | undefined;
  function closeList() {
    if (!kind) return;
    const List = kind;
    blocks.push(<List key={blocks.length}>{list}</List>);
    list = [];
    kind = undefined;
  }
  for (const { insert, attributes: attrs = {} } of ops) {
    insert.split('\n').forEach((text, i) => {
      if (i > 0) {
        const next = attrs.list && (attrs.list === 'ordered' ? 'ol' : 'ul');
        if (next !== kind) closeList();
        if (next) {
          kind = next;
          list.push(<li key={list.length}>{line}</li>);
        } else {
          const Block = attrs.header === 2 ? 'h2' : attrs.header === 3 ? 'h3' : attrs.blockquote ? 'blockquote' : 'p';
          blocks.push(<Block key={blocks.length}>{line.length ? line : <br />}</Block>);
        }
        line = [];
      }
      if (!text) return;
      let node: ReactNode = text;
      if (attrs.bold) node = <strong>{node}</strong>;
      if (attrs.italic) node = <em>{node}</em>;
      if (attrs.underline) node = <u>{node}</u>;
      if (attrs.link && /^https?:\/\//i.test(attrs.link)) node = <a href={attrs.link}>{node}</a>;
      line.push(<Fragment key={line.length}>{node}</Fragment>);
    });
  }
  closeList();
  return blocks;
}

export default function News({ article = false }: { article?: boolean }) {
  const lang = useStore($language, { ssr: 'initial' });
  const t = copy[lang];
  const [news, setNews] = useState<CampingNews | null>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let controller: AbortController;
    async function refresh() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const current = await fetchNews(article, signal);
        if (signal.aborted) return;
        setNews(current);
        setFailed(false);
      } catch {
        if (!signal.aborted) setFailed(true);
      }
    }
    function onVisibility() {
      if (document.visibilityState === 'visible') void refresh();
    }
    void refresh();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      controller.abort();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [article, attempt]);

  if (!article) {
    if (!news || failed) return null;
    return (
      <section className="camp-news camp-shell" aria-label={t.label}>
        <a href="/novedades/" className="camp-news-card">
          {banner(news)}
          <div className="camp-news-summary">
            <div>
              <span className="camp-news-label"><Megaphone aria-hidden="true" size={17} /> {t.label}</span>
              <h2>{news.title}</h2>
            </div>
            <span className="camp-news-read">{t.read} <ArrowRight aria-hidden="true" size={18} /></span>
          </div>
        </a>
      </section>
    );
  }

  return (
    <div className="camp-shell camp-news-page">
      <a className="camp-news-back" href="/"><ArrowLeft aria-hidden="true" size={18} /> {t.back}</a>
      {failed ? (
        <div role="alert"><h1 className="camp-heading">{t.error}</h1>
          <button className="camp-news-read" onClick={() => { setFailed(false); setAttempt(a => a + 1); }}>{t.retry}</button>
        </div>
      ) : news ? (
        <article>
          {banner(news)}
          <div className="camp-news-copy">
            <header>
              <span className="camp-news-label"><Megaphone aria-hidden="true" size={17} /> {t.label}</span>
              <time dateTime={news.published_at}>{new Date(news.published_at!).toLocaleDateString(lang, {
                dateStyle: 'long', timeZone: 'America/Montevideo',
              })}</time>
            </header>
            <h1 className="camp-heading">{news.title}</h1>
            <div className="camp-news-text">{richText(news.content!)}</div>
          </div>
        </article>
      ) : <h1 className="camp-heading" aria-live="polite">{news === null ? t.empty : t.loading}</h1>}
    </div>
  );
}

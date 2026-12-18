"use client";

import { useEffect, useId, useRef, useState } from 'react';
import {
  Badge, Button, Card, CardRadio, Checkbox, CopyButton, Dialog, Disclosure, Field, Input,
  LinkButton, Notice, NumberField, SegmentedControl, Select, Slider, Spinner, Tabs, TextArea, Toggle,
} from '@yumyum-player/ui/primitives';
import './landing.css';

const poster = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1400" height="4200"%3E%3Crect width="1400" height="4200" fill="%233b5268"/%3E%3Cpath d="M0 1400L500 800l300 300 600-600v1100H0" fill="%237a97b2"/%3E%3C/svg%3E';

function VideoTour({ t, src }: { t: (en: string, ru: string) => string; src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  useEffect(() => {
    const node = video.current;
    // A prerendered video can load its metadata before hydration.
    if (node && Number.isFinite(node.duration)) setDuration(node.duration);
    return () => node?.pause();
  }, []);
  return <>
    <video ref={video} src={src} poster={poster} preload="metadata" controls={started}
      aria-label={t('Product tour', 'Демонстрация продукта')} width={280}
      onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
      onTimeUpdate={event => setPosition(event.currentTarget.currentTime)} />
    {!started && <Button type="button" onClick={() => {
      setStarted(true);
      void video.current?.play().catch(() => setStarted(false));
    }}>{t('Play tour', 'Запустить видео')}</Button>}
    <div className="demo-timeline">
      <Slider max={duration} step={0.01} value={position} disabled={!duration}
        aria-label={t('Video position', 'Позиция видео')}
        aria-valuetext={`${position.toFixed(2)} ${t('seconds', 'секунды')}`}
        onChange={value => { if (video.current) video.current.currentTime = value; setPosition(value); }} />
    </div>
  </>;
}

export function LandingDemo({ mediaSrc = '/tour.mp4' }: { mediaSrc?: string }) {
  const [locale, setLocale] = useState('en');
  const [anchor, setAnchor] = useState('#guide');
  const [light, setLight] = useState(false);
  const [amount, setAmount] = useState('0.1');
  const [limitDraft, setLimitDraft] = useState('2');
  const [host, setHost] = useState('local');
  const [preset, setPreset] = useState<string>();
  const [configured, setConfigured] = useState(false);
  const [webRtc, setWebRtc] = useState(false);
  const [submitted, setSubmitted] = useState('');
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const [status, setStatus] = useState('open');
  const [currency, setCurrency] = useState('EUR');
  const [platform, setPlatform] = useState('mac');
  const [tour, setTour] = useState('video');
  const [task, showTask] = useState(false);
  const [photo, showPhoto] = useState(false);
  const [fallback, setFallback] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const copy = useRef<HTMLButtonElement>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  const toggleId = useId();
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'ru' || requested === 'en') setLocale(requested);
    const syncAnchor = () => setAnchor(location.hash || '#guide');
    syncAnchor();
    window.addEventListener('hashchange', syncAnchor);
    setReady(true);
    return () => window.removeEventListener('hashchange', syncAnchor);
  }, []);

  const limit = /^\d+$/.test(limitDraft) ? Number(limitDraft) : 2;
  const parsedAmount = Number(amount.replace(',', '.'));
  const validAmount = !!amount.trim() && Number.isFinite(parsedAmount) && parsedAmount >= 0 && parsedAmount <= limit;
  const links = [
    { value: 'setup', label: t('Installation', 'Установка') },
    { value: 'video', label: t('Video guide', 'Руководство по видео') },
  ];

  return <main className="demo-site" lang={locale} data-theme={light ? 'light' : 'dark'} data-ready={ready}>
    <h1>{t('Landing controls', 'Компоненты для сайта')}</h1>
    <nav aria-label={t('Language', 'Язык')} className="demo-row">
      {['en', 'ru'].map(lang => <LinkButton key={lang} size="sm" variant="ghost" lang={lang} hrefLang={lang}
        href={`?lang=${lang}${anchor}`} aria-current={locale === lang ? 'page' : undefined}
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          history.replaceState(history.state, '', event.currentTarget.href);
          setLocale(lang);
        }}>{lang.toUpperCase()}</LinkButton>)}
      <Button type="button" size="sm" onClick={() => setLight(!light)}>{t('Theme', 'Тема')}</Button>
    </nav>
    <LinkButton href="#guide" variant="primary" wrap fullWidth>
      <span aria-hidden="true">↓</span><span>{t('Download the installer and read the detailed setup guide for this platform',
        'Скачать установщик и открыть подробное руководство по настройке системы на выбранной платформе')}</span>
      <span>45 MB</span>
    </LinkButton>
    <LinkButton href="/tour.mp4" download="tour.mp4" size="sm">{t('Download sample', 'Скачать пример')}</LinkButton>
    <Card>
      <div className="demo-row">
        <Badge label={t('Licensing', 'Лицензирование')} className="demo-badge" data-topic="license" />
        <Badge label={t('Professional plan', 'Тариф «Профессиональный»')} variant="primary" />
        {(['info', 'neutral', 'primary', 'warning', 'danger', 'rec'] as const).map(variant =>
          <Badge key={variant} label={variant} variant={variant} />)}
      </div>
    </Card>

    <form aria-label={t('Project', 'Проект')} onSubmit={event => {
      event.preventDefault();
      if (!validAmount) { setConfigured(true); return; }
      const data = new FormData(event.currentTarget);
      setSubmitted(`${data.get('host')}/${data.get('amount')}`);
    }}>
      <fieldset>
        <legend>{t('Where to host', 'Где разместить')}</legend>
        <div className="demo-options">
          <CardRadio title={t('Local', 'Локально')} description={t('Use this computer', 'Использовать этот компьютер')}
            name="host" value="local" required checked={host === 'local'} onChange={() => setHost('local')} />
          <CardRadio title={t('Server', 'Сервер')} description={t('Use separate hardware', 'Использовать отдельный компьютер')}
            name="host" value="server" checked={host === 'server'} onChange={() => setHost('server')} />
          <CardRadio title={t('Unavailable', 'Недоступно')} name="host" value="disabled" disabled />
        </div>
      </fieldset>
      <Button type="button" variant="card" active={preset === 'small'} onClick={() => { setPreset('small'); setAmount('0.1'); }}>
        {t('Small project preset', 'Шаблон небольшого проекта')}
      </Button>
      <div className="demo-narrow">
        <NumberField name="amount" label={t('Months', 'Месяцы')} value={amount} min={0} max={limit} step={0.1}
          description={t('Decimals accepted', 'Допустим дробный ввод')}
          error={configured && !validAmount ? t('Review the value', 'Проверьте значение') : undefined}
          decrementLabel={t('Decrease months', 'Уменьшить число месяцев')}
          incrementLabel={t('Increase months', 'Увеличить число месяцев')}
          onChange={value => { setAmount(value); setPreset(undefined); }} onCommit={() => setConfigured(true)} />
      </div>
      <NumberField label={t('Extra devices', 'Дополнительные устройства')} value={limitDraft} min={0} max={9} step={1}
        decrementLabel={t('Decrease limit', 'Уменьшить лимит')} incrementLabel={t('Increase limit', 'Увеличить лимит')}
        labelAction={<Button type="button" size="sm" onClick={() => setLimitDraft('2')}>{t('All', 'Все')}</Button>}
        onChange={setLimitDraft} />
      <Field label={t('Updates', 'Обновления')} description={<span id="update-cost">{t('Update cost', 'Стоимость обновлений')}</span>}>
        {props => <Select {...props} aria-describedby="update-cost" ref={select} defaultValue="basic">
          <optgroup label={t('Plans', 'Тарифы')}><option value="basic">{t('A long basic plan description for updates', 'Длинное описание базового тарифа обновлений')}</option>
            <option value="extended">{t('Extended', 'Расширенный')}</option></optgroup>
        </Select>}
      </Field>
      <div className="demo-toggle"><Toggle id={toggleId} checked={webRtc} onChange={setWebRtc} />
        <label htmlFor={toggleId}>WebRTC</label></div>
      <Disclosure title={t('Advanced settings', 'Расширенные настройки')} variant="divider">
        <Field label={t('Notes', 'Заметки')}>{props => <Input {...props} defaultValue="Keep this" />}</Field>
      </Disclosure>
      <label><Checkbox name="consent" required /> {t('I agree', 'Я согласен')}</label>
      <div><Button type="submit" variant="primary">{t('Submit project', 'Отправить проект')}</Button></div>
      <output data-test="submitted">{submitted}</output>
    </form>

    <section id="guide">
      <Disclosure title="FAQ" description={t('Expand the answer', 'Раскрыть ответ')}>
        <p>{t('Native disclosure content', 'Содержимое ответа')}</p>
      </Disclosure>
      <Disclosure title={t('Release history', 'История выпусков')} variant="divider"><p>2.5.0</p></Disclosure>
      <Field label={t('Search help', 'Поиск в справке')}>
        {props => <div className="demo-search">
          <span aria-hidden="true">⌕</span><Input {...props} type="search" ref={search} value={query}
            onChange={event => setQuery(event.currentTarget.value)} />
          <Button type="button" iconOnly aria-label={t('Clear search', 'Очистить поиск')}
            onClick={() => { setQuery(''); search.current?.focus(); }}>×</Button>
        </div>}
      </Field>
      <ul>{links.filter(link => link.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
        .map(link => <li key={link.value}><a href={`#${link.value}`}>{link.label}</a></li>)}</ul>
      <div id="setup"><Notice variant="info">{t('Install from the downloads page', 'Установите со страницы загрузок')}</Notice></div>
      <Spinner size={18} aria-label={t('Loading example', 'Пример загрузки')} />
    </section>

    <div id="video">
      <Tabs label={t('Product media', 'Материалы продукта')} value={tour} onChange={setTour} choicesClassName="demo-tabs"
        items={[
          { value: 'video', label: t('Video', 'Видео'), content: <VideoTour src={mediaSrc} t={t} /> },
          { value: 'photos', label: t('Screenshots', 'Снимки экрана'), content: <p>{t('Screenshots', 'Снимки экрана')}</p> },
          { value: 'updates', label: <>{t('Updates', 'Обновления')} <span>3</span></>, className: 'demo-option', content: '2.5.0' },
        ]} />
      <Tabs label={t('Platform pages', 'Страницы платформ')} value={platform} onChange={setPlatform} choicesClassName="demo-platform-tabs"
        items={[{ value: 'mac', label: 'Mac', content: 'macOS' }, { value: 'win', label: 'Windows', content: 'Windows' }]} />
      <SegmentedControl label={t('Currency', 'Валюта')} value={currency} onChange={setCurrency}
        options={[{ value: 'EUR', label: 'EUR' }, { value: 'USD', label: 'USD' }]} />
      <SegmentedControl label={t('Status', 'Статус')} value={status} onChange={setStatus} choicesClassName="demo-status"
        options={['open', 'planned', 'work', 'done'].map(value => ({ value, label: value }))} />
      <div className="demo-row" aria-label={t('Topic', 'Тема')}>
        {['all', 'license', 'support'].map(value => <Button key={value} type="button"
          size="sm" active={topic === value} onClick={() => setTopic(value)}>{value}</Button>)}
      </div>
      <Button type="button" variant="card" onClick={() => showTask(true)}>{t('Open task', 'Открыть задачу')}</Button>
      <Dialog open={task} onClose={() => showTask(false)} title={t('Roadmap task', 'Задача дорожной карты')}>
        <Button type="button" onClick={() => showPhoto(true)}>{t('Open large screenshot', 'Открыть большой снимок')}</Button>
        <Dialog open={photo} onClose={() => showPhoto(false)} variant="media" title={t('Large screenshot', 'Большой снимок')}>
          <img src={poster} width={1400} height={4200} alt={t('Example dashboard image', 'Пример снимка панели')} />
        </Dialog>
        <div className="demo-copy">
          <CopyButton ref={copy} iconOnly aria-label={t('Copy command', 'Копировать команду')} text="yumyums --help"
            successMessage={t('Copied', 'Скопировано')} errorMessage={t('Copy manually', 'Скопируйте вручную')}
            onCopyError={setFallback}>⧉</CopyButton>
        </div>
        <Dialog open={fallback !== null} onClose={() => setFallback(null)} returnFocusRef={copy} initialFocusRef={manual}
          title={t('Manual copying', 'Ручное копирование')}>
          <TextArea ref={manual} readOnly aria-label={t('Command', 'Команда')} value={fallback ?? ''}
            onFocus={event => event.currentTarget.select()} />
        </Dialog>
      </Dialog>
    </div>
  </main>;
}

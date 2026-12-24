import { memo, useEffect, useRef, useState } from 'react';

export const MAX_VISIBLE_QUEUE_PILLS = 24;
export const MAX_EXPANDED_QUEUE_PILLS = 60;

export const getTopGrumblerKey = (queue) => {
  let bestId = null;
  let bestRatio = -1;
  for (let i = 0; i < queue.length; i++) {
    const c = queue[i];
    if (!c.grumbleText) continue;
    const r = c.waitTime / Math.max(1, c.maxPatience);
    if (r > bestRatio) {
      bestRatio = r;
      bestId = c.id;
    }
  }
  return bestId;
};

const CalledDeskRow = memo(({
  deskId,
  ticket,
  categoryName,
  isPlayerTicket,
  isSpecial,
  hasAppointment
}) => {
  const rowCls = isPlayerTicket
    ? 'bg-mo-blue/40 border-emerald-400'
    : isSpecial
    ? 'bg-purple-950/70 border-purple-400'
    : hasAppointment
    ? 'bg-sky-950/60 border-mo-cyan'
    : 'bg-slate-900 border-amber-400';

  const ticketCls = isPlayerTicket
    ? 'text-emerald-300'
    : isSpecial
    ? 'text-purple-300'
    : hasAppointment
    ? 'text-sky-300'
    : 'text-amber-400';

  return (
    <div className={`flex justify-between items-center rounded px-3 py-2 border-l-4 shadow ${rowCls}`}>
      <div className="flex flex-col min-w-0">
        <span className={`text-2xl lg:text-3xl font-mono font-black tracking-wider ${ticketCls}`}>
          {ticket}
        </span>
        <span className="text-[9px] text-slate-400 font-bold uppercase truncate max-w-[120px]">
          {categoryName}
        </span>
      </div>
      <div className="text-3xl lg:text-4xl font-mono font-extrabold text-white shrink-0">
        {String(deskId).padStart(2, '0')}
      </div>
    </div>
  );
});

const QueueTicketPill = memo(({
  ticket,
  isImpatient,
  isSpecial,
  hasAppointment,
  persona,
  isPlayerTicket,
  waitMinutes,
  categoryName,
  caseName
}) => {
  const badgeColor = isImpatient
    ? 'border-red-500 bg-red-950/75 text-red-200'
    : isSpecial
    ? 'border-purple-400 bg-purple-950/70 text-purple-200'
    : hasAppointment
    ? 'border-mo-cyan bg-sky-950/60 text-sky-200'
    : 'border-slate-700 bg-slate-800 text-slate-200';

  return (
    <div
      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${badgeColor} flex items-center gap-1`}
      title={`${categoryName}: ${caseName} (Várakozás: ${waitMinutes}p)`}
    >
      <span>{ticket}</span>
      {persona === 'senior' && (
        <i className="fa-solid fa-person-cane text-[9px] text-teal-300" title="Idős ügyfél" />
      )}
      {persona === 'complaint_lover' && (
        <i className="fa-solid fa-book-open text-[9px] text-rose-300" title="Panaszkönyv-kedvelő ügyfél" />
      )}
      {isPlayerTicket && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
    </div>
  );
});

export const areTvPropsEqual = (prevProps, nextProps) => {
  if (prevProps.activeTab !== nextProps.activeTab) return false;
  if (prevProps.collapsed !== nextProps.collapsed) return false;
  if (prevProps.showWaitingRoomBar !== nextProps.showWaitingRoomBar) return false;
  if (prevProps.dailySelfServed !== nextProps.dailySelfServed) return false;
  if (prevProps.dailyInfoDeskSaved !== nextProps.dailyInfoDeskSaved) return false;
  if ((prevProps.waitingRoomUpgrades || []).length !== (nextProps.waitingRoomUpgrades || []).length) return false;
  const pd = prevProps.desks;
  const nd = nextProps.desks;
  if (pd !== nd) {
    if (pd.length !== nd.length) return false;
    for (let i = 0; i < pd.length; i++) {
      const pa = pd[i].activeCustomer;
      const na = nd[i].activeCustomer;
      if (!pa && !na) continue;
      if (!pa || !na) return false;
      if (pa.id !== na.id || pa.calledAt !== na.calledAt || pa.ticket !== na.ticket) return false;
    }
  }
  const pq = prevProps.queue;
  const nq = nextProps.queue;
  if (pq === nq) return true;
  if (pq.length !== nq.length) return false;
  const visibleLimit = Math.min(pq.length, MAX_VISIBLE_QUEUE_PILLS);
  for (let i = 0; i < visibleLimit; i++) {
    const pc = pq[i];
    const nc = nq[i];
    if (pc.id !== nc.id) return false;
    if ((pc.waitTime / Math.max(1, pc.maxPatience) > 0.75) !== (nc.waitTime / Math.max(1, nc.maxPatience) > 0.75)) return false;
    const waitBucket = nc.isPlayerTicket ? 60 : 300;
    if (Math.floor(pc.waitTime / waitBucket) !== Math.floor(nc.waitTime / waitBucket)) return false;
    if (pc.grumbleText !== nc.grumbleText) return false;
  }
  if (pq.length > MAX_VISIBLE_QUEUE_PILLS) {
    for (let i = MAX_VISIBLE_QUEUE_PILLS; i < pq.length; i++) {
      if (pq[i].id !== nq[i].id || pq[i].grumbleText !== nq[i].grumbleText) return false;
      if (nq[i].isPlayerTicket && Math.floor(pq[i].waitTime / 60) !== Math.floor(nq[i].waitTime / 60)) return false;
    }
  }
  if (getTopGrumblerKey(pq) !== getTopGrumblerKey(nq)) return false;
  return true;
};

const WR_ICON_MAP = {
  water_dispenser: { icon: 'fa-glass-water', label: 'Ballonos vízautomata (+türelem)' },
  comfy_chairs: { icon: 'fa-chair', label: 'Párnázott várótermi széksor (+türelem)' },
  kids_corner: { icon: 'fa-shapes', label: 'Gyereksarok & Színezőasztal (+türelem)' },
  self_service_kiosk: { icon: 'fa-tablet-screen-button', label: 'Önkiszolgáló E-Terminál aktív' },
  info_desk: { icon: 'fa-circle-info', label: 'Információs Pult aktív (szűrés ~90%)' }
};

export const TvDisplayPanel = memo(({
  desks,
  queue,
  activeTab,
  collapsed = false,
  onToggleCollapse,
  waitingRoomUpgrades = [],
  dailySelfServed = 0,
  dailyInfoDeskSaved = 0,
  showWaitingRoomBar = false
}) => {
  const [queueExpanded, setQueueExpanded] = useState(false);
  const [selfPulse, setSelfPulse] = useState(false);
  const [infoPulse, setInfoPulse] = useState(false);
  const prevSelfRef = useRef(dailySelfServed);
  const prevInfoRef = useRef(dailyInfoDeskSaved);

  useEffect(() => {
    if (dailySelfServed > prevSelfRef.current) {
      setSelfPulse(true);
      const t = setTimeout(() => setSelfPulse(false), 750);
      prevSelfRef.current = dailySelfServed;
      return () => clearTimeout(t);
    }
    prevSelfRef.current = dailySelfServed;
  }, [dailySelfServed]);

  useEffect(() => {
    if (dailyInfoDeskSaved > prevInfoRef.current) {
      setInfoPulse(true);
      const t = setTimeout(() => setInfoPulse(false), 750);
      prevInfoRef.current = dailyInfoDeskSaved;
      return () => clearTimeout(t);
    }
    prevInfoRef.current = dailyInfoDeskSaved;
  }, [dailyInfoDeskSaved]);

  const hasWrFooter = showWaitingRoomBar && waitingRoomUpgrades.length > 0;
  const hasSelfKiosk = waitingRoomUpgrades.includes('self_service_kiosk');
  const hasInfoDesk = waitingRoomUpgrades.includes('info_desk');

  const calledDesks = desks
    .filter(d => d.activeCustomer)
    .sort((a, b) => (b.activeCustomer.calledAt || 0) - (a.activeCustomer.calledAt || 0));

  let grumbler = null;
  let bestRatio = -1;
  for (let i = 0; i < queue.length; i++) {
    const c = queue[i];
    if (!c.grumbleText) continue;
    const r = c.waitTime / Math.max(1, c.maxPatience);
    if (r > bestRatio) {
      bestRatio = r;
      grumbler = c;
    }
  }

  const cap = queueExpanded ? MAX_EXPANDED_QUEUE_PILLS : MAX_VISIBLE_QUEUE_PILLS;
  let visibleQueue = queue;
  if (queue.length > cap) {
    visibleQueue = queue.slice(0, cap);
    const playerTicket = queue.find(c => c.isPlayerTicket);
    if (playerTicket && !visibleQueue.some(c => c.id === playerTicket.id)) {
      visibleQueue = [...visibleQueue, playerTicket];
    }
  }
  const hiddenQueueCount = Math.max(0, queue.length - visibleQueue.length);

  // Desktop collapsed slim rail
  if (collapsed && activeTab !== 'display') {
    return (
      <section
        data-tv-collapsed="true"
        className="hidden md:flex md:w-12 flex-col items-center justify-between bg-slate-950 rounded border-2 border-slate-700 shadow-lg py-2.5 px-1 shrink-0 select-none"
      >
        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            data-toggle-tv-panel="true"
            onClick={onToggleCollapse}
            title="Központi Ügyfélhívó kijelző kinyitása"
            aria-label="Központi Ügyfélhívó kijelző kinyitása"
            className="w-8 h-8 rounded bg-mo-blue hover:bg-mo-blue-dark text-white border border-mo-cyan/40 flex items-center justify-center shadow"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
          <div className="flex flex-col items-center text-mo-cyan" title="Behívott ügyfelek">
            <i className="fa-solid fa-tv text-sm"></i>
            <span className="font-mono font-black text-xs text-white mt-0.5">{calledDesks.length}</span>
          </div>
          <div className="w-6 h-px bg-slate-700"></div>
          <div className="flex flex-col items-center text-amber-400" title="Várakozó ügyfelek">
            <i className="fa-solid fa-users text-xs"></i>
            <span className={`font-mono font-black text-xs mt-0.5 ${queue.length >= 10 ? 'text-amber-300' : 'text-white'}`}>
              {queue.length}
            </span>
          </div>
        </div>
        <span className="text-[9px] font-extrabold tracking-widest uppercase text-slate-400 [writing-mode:vertical-rl] rotate-180">
          Kijelző
        </span>
      </section>
    );
  }

  return (
    <section
      data-tv-collapsed="false"
      className={`tv-panel-perf w-full md:w-[30%] lg:w-[23%] xl:w-[22%] flex-col bg-slate-950 rounded border-2 border-slate-700 shadow-lg overflow-hidden shrink-0 ${activeTab === 'display' ? 'flex h-full' : 'hidden md:flex'}`}
    >
      <div className="bg-mo-blue text-white px-2.5 py-2 font-extrabold tracking-wider text-xs uppercase border-b border-slate-700 shrink-0 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 min-w-0" title="Fent az éppen behívott sorszámok, lent pedig a váróteremben sorban álló ügyfelek láthatók.">
          <i className="fa-solid fa-tv text-mo-cyan shrink-0"></i>
          <span className="truncate">Központi Ügyfélhívó</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {onToggleCollapse && (
            <button
              type="button"
              data-toggle-tv-panel="true"
              onClick={onToggleCollapse}
              title="Központi Ügyfélhívó összecsukása (több hely az ablakoknak)"
              aria-label="Központi Ügyfélhívó összecsukása"
              className="hidden md:inline-flex items-center justify-center w-6 h-6 rounded bg-white/10 hover:bg-white/25 border border-white/25 text-white text-[10px]"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
          )}
        </div>
      </div>
      <div className="flex text-slate-400 font-bold px-3 py-1.5 bg-slate-900 border-b border-slate-800 uppercase text-[10px] tracking-wider shrink-0">
        <div className="w-1/2">Sorszám</div>
        <div className="w-1/2 text-right">Ablak</div>
      </div>
      <div className="flex-1 overflow-y-auto bg-slate-950 p-2 space-y-1.5 scrollbar-thin">
        {calledDesks.length === 0 && (
          <div className="text-slate-600 h-full flex items-center justify-center italic text-xs text-center p-4">
            Jelenleg nincs aktívan behívott sorszám.
          </div>
        )}
        {calledDesks.map(desk => (
          <CalledDeskRow
            key={desk.id}
            deskId={desk.id}
            ticket={desk.activeCustomer.ticket}
            categoryName={desk.activeCustomer.categoryName}
            isPlayerTicket={Boolean(desk.activeCustomer.isPlayerTicket)}
            isSpecial={Boolean(desk.activeCustomer.isSpecial)}
            hasAppointment={Boolean(desk.activeCustomer.hasAppointment)}
          />
        ))}
      </div>

      <div
        style={{ contain: 'layout style paint' }}
        className={`bg-slate-900 border-t border-slate-800 px-2.5 pt-2.5 ${hasWrFooter ? 'pb-2.5' : 'pb-16 md:pb-2.5'} flex flex-col shrink-0 min-h-[10.5rem] max-h-56`}
      >
        <div className="text-slate-300 text-[10px] font-bold uppercase tracking-wider mb-1.5 flex justify-between items-center gap-1.5">
          <span>Várakozó Ügyfelek</span>
          <span className="bg-mo-blue text-white px-2 py-0.5 rounded-[2px] font-mono">{queue.length} fő</span>
        </div>
        {grumbler && (
          <div className="mb-1.5 bg-amber-950/80 border border-amber-500/70 rounded-[2px] px-2 py-1 text-[10px] text-amber-200 leading-snug flex items-start gap-1.5">
            <i className="fa-solid fa-comment-dots text-amber-400 mt-0.5 shrink-0"></i>
            <span className="min-w-0">
              <strong className="font-mono text-amber-300 mr-1">{grumbler.ticket}:</strong>
              „{grumbler.grumbleText}”
            </span>
          </div>
        )}
        <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
          {queue.length === 0 ? (
            <div className="text-slate-600 text-[11px] italic text-center h-full flex items-center justify-center">
              A váróteremben jelenleg nem várakozik ügyfél.
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 content-start">
              {visibleQueue.map(customer => (
                <QueueTicketPill
                  key={customer.id}
                  ticket={customer.ticket}
                  isImpatient={customer.waitTime / Math.max(1, customer.maxPatience) > 0.75}
                  isSpecial={Boolean(customer.isSpecial)}
                  hasAppointment={Boolean(customer.hasAppointment)}
                  persona={customer.persona}
                  isPlayerTicket={Boolean(customer.isPlayerTicket)}
                  waitMinutes={Math.floor(customer.waitTime / 60)}
                  categoryName={customer.categoryName}
                  caseName={customer.type.name}
                />
              ))}
              {hiddenQueueCount > 0 && (
                <button
                  type="button"
                  data-toggle-queue-expand="true"
                  onClick={() => setQueueExpanded(true)}
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-[2px] border border-slate-600 bg-slate-800 hover:bg-slate-700 text-sky-300"
                >
                  +{hiddenQueueCount} várakozó
                </button>
              )}
              {queueExpanded && queue.length > MAX_VISIBLE_QUEUE_PILLS && (
                <button
                  type="button"
                  data-toggle-queue-expand="true"
                  onClick={() => setQueueExpanded(false)}
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-[2px] border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300"
                >
                  Kevesebb ▲
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {hasWrFooter && (
        <div
          data-waiting-room-status="true"
          className="bg-slate-950 border-t border-slate-800 px-2.5 py-1.5 pb-16 md:pb-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-300 shrink-0"
        >
          <div className="flex items-center gap-1 min-w-0">
            {waitingRoomUpgrades.map(id => {
              const meta = WR_ICON_MAP[id];
              if (!meta) return null;
              return (
                <span
                  key={id}
                  title={meta.label}
                  className="w-5 h-5 rounded-[2px] bg-slate-900 border border-slate-700 text-emerald-300 inline-flex items-center justify-center shrink-0"
                >
                  <i className={`fa-solid ${meta.icon} text-[9px]`}></i>
                </span>
              );
            })}
          </div>
          {(hasSelfKiosk || hasInfoDesk) && (
            <div className="flex items-center gap-1.5 font-mono text-[9.5px] shrink-0">
              {hasSelfKiosk && (
                <span
                  title={`Önkiszolgáló terminál ma elintézett: ${dailySelfServed} ügy`}
                  className={`px-1.5 py-0.5 rounded-[2px] border border-emerald-500/40 bg-emerald-950/60 text-emerald-300 whitespace-nowrap ${selfPulse ? 'waiting-stat-pulse' : ''}`}
                >
                  Önkisz.: <strong>{dailySelfServed}</strong>
                </span>
              )}
              {hasInfoDesk && (
                <span
                  title={`Információs pult ma kiszűrt: ${dailyInfoDeskSaved} hiányos ügy`}
                  className={`px-1.5 py-0.5 rounded-[2px] border border-sky-500/40 bg-sky-950/60 text-sky-300 whitespace-nowrap ${infoPulse ? 'waiting-stat-pulse' : ''}`}
                >
                  Infó: <strong>{dailyInfoDeskSaved}</strong>
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}, areTvPropsEqual);

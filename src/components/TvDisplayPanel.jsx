import { memo } from 'react';

export const MAX_VISIBLE_QUEUE_PILLS = 45;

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

export const areTvPropsEqual = (prevProps, nextProps) => {
  if (prevProps.activeTab !== nextProps.activeTab) return false;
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

export const TvDisplayPanel = memo(({ desks, queue, activeTab }) => {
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

  let visibleQueue = queue;
  if (queue.length > MAX_VISIBLE_QUEUE_PILLS) {
    visibleQueue = queue.slice(0, MAX_VISIBLE_QUEUE_PILLS);
    const playerTicket = queue.find(c => c.isPlayerTicket);
    if (playerTicket && !visibleQueue.some(c => c.id === playerTicket.id)) {
      visibleQueue = [...visibleQueue, playerTicket];
    }
  }
  const hiddenQueueCount = Math.max(0, queue.length - visibleQueue.length);

  return (
    <section className={`tv-panel-perf w-full md:w-1/3 lg:w-1/4 flex-col bg-slate-950 rounded border-2 border-slate-700 shadow-lg overflow-hidden shrink-0 ${activeTab === 'display' ? 'flex h-full' : 'hidden md:flex'}`}>
      <div className="bg-mo-blue text-white text-center py-2 font-extrabold tracking-widest text-xs uppercase border-b border-slate-700 shrink-0 flex items-center justify-center gap-2">
        <i className="fa-solid fa-tv text-mo-cyan"></i>
        <span>Központi Ügyfélhívó</span>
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
          <div key={desk.id} className={`flex justify-between items-center rounded px-3 py-2.5 border-l-4 shadow ${
            desk.activeCustomer.isPlayerTicket
              ? 'bg-mo-blue/40 border-emerald-400'
              : desk.activeCustomer.isSpecial
              ? 'bg-purple-950/70 border-purple-400'
              : desk.activeCustomer.hasAppointment
              ? 'bg-sky-950/60 border-mo-cyan'
              : 'bg-slate-900 border-amber-400'
          }`}>
            <div className="flex flex-col">
              <span className={`text-2xl lg:text-3xl font-mono font-black tracking-wider ${
                desk.activeCustomer.isPlayerTicket
                  ? 'text-emerald-300'
                  : desk.activeCustomer.isSpecial
                  ? 'text-purple-300'
                  : desk.activeCustomer.hasAppointment
                  ? 'text-sky-300'
                  : 'text-amber-400'
              }`}>
                {desk.activeCustomer.ticket}
              </span>
              <span className="text-[9px] text-slate-400 font-bold uppercase truncate max-w-[120px]">
                {desk.activeCustomer.categoryName}
              </span>
            </div>
            <div className="text-3xl lg:text-4xl font-mono font-extrabold text-white">
              {desk.id.toString().padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border-t border-slate-800 px-2.5 pt-2.5 pb-16 md:pb-2.5 flex flex-col shrink-0 min-h-[11rem] max-h-56">
        <div className="text-slate-300 text-[10px] font-bold uppercase tracking-wider mb-1.5 flex justify-between items-center">
          <span>Várakozó Ügyfelek</span>
          <span className="bg-mo-blue text-white px-2 py-0.5 rounded font-mono">{queue.length} fő</span>
        </div>
        {grumbler && (
          <div className="mb-1.5 bg-amber-950/80 border border-amber-500/70 rounded px-2 py-1 text-[10px] text-amber-200 leading-snug flex items-start gap-1.5">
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
              {visibleQueue.map(customer => {
                const patienceRatio = customer.waitTime / customer.maxPatience;
                const badgeColor = patienceRatio > 0.75
                  ? 'border-red-500 bg-red-950/75 text-red-200'
                  : customer.isSpecial
                  ? 'border-purple-400 bg-purple-950/70 text-purple-200'
                  : customer.hasAppointment
                  ? 'border-mo-cyan bg-sky-950/60 text-sky-200'
                  : 'border-slate-700 bg-slate-800 text-slate-200';

                return (
                  <div
                    key={customer.id}
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${badgeColor} flex items-center gap-1`}
                    title={`${customer.categoryName}: ${customer.type.name} (Várakozás: ${Math.floor(customer.waitTime / 60)}p)`}
                  >
                    <span>{customer.ticket}</span>
                    {customer.persona === 'senior' && (
                      <i className="fa-solid fa-person-cane text-[9px] text-teal-300" title="Idős ügyfél" />
                    )}
                    {customer.persona === 'complaint_lover' && (
                      <i className="fa-solid fa-book-open text-[9px] text-rose-300" title="Panaszkönyv-kedvelő ügyfél" />
                    )}
                    {customer.isPlayerTicket && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                  </div>
                );
              })}
              {hiddenQueueCount > 0 && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-slate-700 bg-slate-900 text-slate-400">
                  +{hiddenQueueCount} további várakozó
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}, areTvPropsEqual);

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
    <section className={`tv-panel-perf w-full md:w-1/3 lg:w-1/4 flex-col bg-[#161915] border-2 border-ink shadow-[4px_4px_0_rgba(30,27,22,0.24)] overflow-hidden shrink-0 ${activeTab === 'display' ? 'flex h-full' : 'hidden md:flex'}`}>
      <div className="bg-[#222720] text-[#f3ebd8] text-center py-2 font-mono font-bold tracking-widest text-xs uppercase border-b-2 border-mo-red shrink-0 flex items-center justify-center gap-2">
        <i className="fa-solid fa-tv text-[#f2c96b]"></i>
        <span>Központi Ügyfélhívó</span>
      </div>
      <div className="flex text-[#bfb49d] font-mono font-bold px-3 py-1.5 bg-[#1b1f1a] border-b border-[#343b31] uppercase text-[10px] tracking-wider shrink-0">
        <div className="w-1/2">Sorszám</div>
        <div className="w-1/2 text-right">Ablak</div>
      </div>
      <div className="flex-1 overflow-y-auto bg-[#161915] p-2 space-y-1.5 scrollbar-thin">
        {calledDesks.length === 0 && (
          <div className="text-[#787264] h-full flex items-center justify-center font-mono text-[11px] text-center p-4">
            Jelenleg nincs aktívan behívott sorszám.
          </div>
        )}
        {calledDesks.map(desk => (
          <div key={desk.id} className={`flex justify-between items-center rounded-[2px] px-3 py-2.5 border-l-4 ${
            desk.activeCustomer.isPlayerTicket
              ? 'bg-[#1c2b20] border-mo-green-border'
              : desk.activeCustomer.isSpecial
              ? 'bg-[#2a281d] border-[#f5c84c]'
              : desk.activeCustomer.hasAppointment
              ? 'bg-[#1a2630] border-[#6f9ec4]'
              : 'bg-[#222720] border-[#f5c84c]'
          }`}>
            <div className="flex flex-col">
              <span className={`text-2xl lg:text-3xl font-mono font-black tracking-wider ${
                desk.activeCustomer.isPlayerTicket
                  ? 'text-green-300'
                  : desk.activeCustomer.isSpecial
                  ? 'text-amber-300'
                  : desk.activeCustomer.hasAppointment
                  ? 'text-blue-200'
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

      <div className="bg-[#1e221d] border-t-2 border-[#353a30] px-2.5 pt-2.5 pb-16 md:pb-2.5 flex flex-col shrink-0 min-h-[11rem] max-h-56">
        <div className="text-[#c9bca2] text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5 flex justify-between items-center">
          <span>Várakozó Ügyfelek</span>
          <span className="bg-mo-red text-[#faf6ec] px-2 py-0.5 rounded-[2px] font-mono">{queue.length} fő</span>
        </div>
        {grumbler && (
          <div className="mb-1.5 bg-[#362814] border border-[#a87928] rounded-[2px] px-2 py-1 text-[10px] text-[#f6e4b8] leading-snug flex items-start gap-1.5">
            <i className="fa-solid fa-comment-dots text-[#f5c84c] mt-0.5 shrink-0"></i>
            <span className="min-w-0">
              <strong className="font-mono text-[#f5c84c] mr-1">{grumbler.ticket}:</strong>
              „{grumbler.grumbleText}”
            </span>
          </div>
        )}
        <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
          {queue.length === 0 ? (
            <div className="text-[#7e7562] text-[11px] font-mono italic text-center h-full flex items-center justify-center">
              A váróteremben jelenleg nem várakozik ügyfél.
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 content-start">
              {visibleQueue.map(customer => {
                const patienceRatio = customer.waitTime / customer.maxPatience;
                const badgeColor = patienceRatio > 0.75
                  ? 'border-mo-red bg-[#3d1715] text-red-200'
                  : customer.isSpecial
                  ? 'border-[#f5c84c] bg-[#2a2f28] text-[#f5c84c]'
                  : customer.hasAppointment
                  ? 'border-[#6f9ec4] bg-[#1a2630] text-[#cfe4f5]'
                  : 'border-[#4a4f43] bg-[#252a23] text-[#e8dfc8]';

                return (
                  <div
                    key={customer.id}
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm border ${badgeColor} flex items-center gap-1`}
                    title={`${customer.categoryName}: ${customer.type.name} (Várakozás: ${Math.floor(customer.waitTime / 60)}p)`}
                  >
                    <span>{customer.ticket}</span>
                    {customer.persona === 'senior' && (
                      <i className="fa-solid fa-person-cane text-[9px] text-green-300" title="Idős ügyfél" />
                    )}
                    {customer.persona === 'complaint_lover' && (
                      <i className="fa-solid fa-book-open text-[9px] text-red-300" title="Panaszkönyv-kedvelő ügyfél" />
                    )}
                    {customer.isPlayerTicket && <span className="w-2 h-2 rounded-full bg-green-400" />}
                  </div>
                );
              })}
              {hiddenQueueCount > 0 && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm border border-slate-700 bg-slate-900 text-slate-400">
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

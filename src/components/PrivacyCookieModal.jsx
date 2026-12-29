import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { isIndie2GoHost, PRIVACY_EXTERNAL_PROVIDERS, PRIVACY_EXTERNAL_PROVIDERS_INDIE2GO } from '../data/portal';

export const PrivacyCookieModal = memo(({ isOpen, onClose, privacyReadUnlocked = false, onMarkRead }) => {
  const bodyRef = useRef(null);
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const isIndie2Go = isIndie2GoHost();
  const providers = isIndie2Go ? PRIVACY_EXTERNAL_PROVIDERS_INDIE2GO : PRIVACY_EXTERNAL_PROVIDERS;

  const checkScrollBottom = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
      setScrolledToBottom(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setScrolledToBottom(false);
      return;
    }
    const t = setTimeout(checkScrollBottom, 80);
    return () => clearTimeout(t);
  }, [isOpen, checkScrollBottom]);

  if (!isOpen) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      data-deploy-target={isIndie2Go ? 'indie2go' : 'web'}
      className="fixed inset-0 bg-slate-900/75 flex items-center justify-center p-2.5 sm:p-4 z-[70] animate-fade-in"
    >
      <div className="modal-panel bg-white border-t-4 border-mo-blue rounded w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-3.5 sm:p-4 bg-mo-blue text-white flex justify-between items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-solid fa-shield-halved text-mo-cyan text-lg shrink-0"></i>
            <div className="min-w-0">
              <h3 id="privacy-modal-title" className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                Cookie- és helyi adattárolási tájékoztató
              </h3>
              <p className="text-[11px] text-blue-100 truncate">
                Kormányablak Szimulátor{isIndie2Go ? ' • Indie 2 Go kiadás' : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tájékoztató bezárása"
            className="w-8 h-8 rounded hover:bg-white/10 flex items-center justify-center text-white shrink-0"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div
          ref={bodyRef}
          onScroll={checkScrollBottom}
          className="flex-1 overflow-y-auto p-3.5 sm:p-5 bg-mo-bg space-y-3 text-xs text-slate-700 leading-relaxed scrollbar-thin"
        >
          <div className="bg-white border border-slate-200 border-l-4 border-l-emerald-600 rounded p-3.5 space-y-1.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-server text-emerald-700"></i>
              <span>{isIndie2Go ? '1. Adatkezelő, tárhely (Indie 2 Go) és sütik' : '1. Adatkezelő, tárhely és sütik hiánya'}</span>
            </div>
            <p>
              <span className="font-bold text-slate-900">Adatkezelő / Üzemeltető (GDPR 13. cikk (1) a)):</span> <strong>Haga Gergely</strong> (magánszemély) • E-mail:{' '}
              <a href="mailto:hagagergo@gmail.com" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">hagagergo@gmail.com</a> • Forráskód:{' '}
              <a href="https://github.com/gergelyhaga/kormanyablakszimulator" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold break-all">github.com/gergelyhaga/kormanyablakszimulator</a>.
            </p>
            {isIndie2Go ? (
              <>
                <p>
                  Ez a kiadás az <strong>Indie 2 Go (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">indie2go.com</code>)</strong> játékportál infrastruktúráján fut csomagolt, statikus (Vite + React + Tailwind) böngészős játékként — <strong>nem</strong> a Cloudflare Pages-en futó önálló weboldalon. A játék a saját csomagjából szolgálja ki a képeket, a böngészőfül-ikont (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logopic.png</code>) és bekapcsolt hangnál a háttérzene MP3 fájlját is.
                </p>
                <p>
                  <strong>Sütik és adatkezelés különválasztása:</strong> maga a játék forráskódja <strong>nem használ</strong> HTTP-sütiket (a kód nem ír a <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">document.cookie</code> tárolóba), nem tartalmaz hirdetést vagy saját követőkódot, és én mint fejlesztő nem gyűjtök rólad személyes vagy játékbeli adatot külső szerverre. Ugyanakkor a játékot befogadó <strong>Indie 2 Go portál</strong> a saját működéséhez (például bejelentkezés, munkamenet, portálszintű statisztikák vagy fiókfunkciók) <strong>saját sütiket alkalmazhat és adatokat kezelhet</strong> az Indie 2 Go saját adatvédelmi és süti-szabályzata szerint — ezekre nekem nincs ráhatásom.
                </p>
              </>
            ) : (
              <>
                <p>
                  A <strong>Kormányablak Szimulátor</strong> éles főoldala (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablakszimulator.hu</code>) teljes mértékben a <strong>Cloudflare Pages</strong> infrastruktúráján fut előfordított, csomagolt (Vite + React + Tailwind) statikus webalkalmazásként, amely a saját csomagjából szolgálja ki a böngészőfül-ikont (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logopic.png</code>) és bekapcsolt hangnál a háttérzene MP3 fájlját is. A fejlesztői (<strong>dev</strong>) előnézeti verzió a <strong>GitHub Pages (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">*.github.io</code>)</strong> felületén érhető el.
                </p>
                <p>
                  Az oldal egyáltalán <strong>nem használ</strong> HTTP-sütiket (a kód nem ír a <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">document.cookie</code> tárolóba), nincs rajta analitika, hirdetés vagy követőkód, és az üzemeltető a játékmenet során semmilyen személyes vagy játékbeli adatot nem gyűjt és nem ment el külső szerverre.
                </p>
              </>
            )}
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-mo-blue rounded p-3.5 space-y-1.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-floppy-disk text-mo-blue"></i>
              <span>2. Helyi mentések a saját böngésződben és .json fájlokban</span>
            </div>
            <p>
              A haladásod és az eredményeid — így az automatikus Karrier-mentés (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_career_autosave_v1</code>), a megszerzett hivatali kitüntetések (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_achievements_v1</code>), a Hivatalvezetői Oklevél (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_diploma_v1</code>), a Kormányablak Arany Díszoklevél (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_career_diploma_v1</code>), az Állampolgári Útlevél pecsétjei, trófeái és választott neve (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_citizen_passport_v1</code>), a Karrierút előrehaladása (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_story_progress_v1</code>), valamint a hivatalértékelések (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_office_ratings_v1</code>) — <strong>csak nálad, a saját böngésződ helyi tárhelyén</strong> (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">localStorage</code>) maradnak.
            </p>
            <p>
              A szimulált KAÜ-bejelentkezés (DÁP / Ügyfélkapu+) aktív állapota (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">kormanyablak_kau_session_v1</code>) az ideiglenes munkamenet-tárhelyen (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">sessionStorage</code>) él, amíg be nem zárod a böngészőlapot (vagy rá nem nyomsz a „Kijelentkezés” gombra).
            </p>
            {isIndie2Go && (
              <p>
                Az Indie 2 Go portálon ezek a böngészőbeli mentések a játékkeret (iframe) saját tárhelyén tárolódnak, és a <strong>.json</strong> export/import segítségével bármikor áthelyezhetők vagy biztonsági másolatként lementhetők.
              </p>
            )}
            <p>
              A kézzel letöltött és visszatöltött <strong>.json</strong> mentésfájlok is végig a saját gépeden vagy telefonodon maradnak, én nem látok rájuk. <strong>Jogalap:</strong> mindez kizárólag a saját eszközödön tárolódik, és az elektronikus hírközlésről szóló <strong>2003. évi C. törvény (Eht.) 155. § (4)</strong> bekezdése szerint a játék működéséhez és az általad kért mentésekhez feltétlenül szükséges — ezért {isIndie2Go ? 'a játék saját felületén nem jelenítek meg külön süti-elfogadó ablakot (a befogadó portál süti-beállításait maga az Indie 2 Go kezeli).' : 'nem jelenítek meg felugró süti-elfogadó ablakot.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-mo-cyan rounded p-3.5 space-y-2.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-globe text-mo-cyan"></i>
              <span>3. Külső tárhelyek, erőforrások és adatvédelmi tájékoztatóik</span>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded p-2.5 text-slate-800 space-y-1.5">
              <div className="font-extrabold text-mo-blue flex items-center gap-1.5">
                <i className="fa-solid fa-circle-info"></i>
                <span>Mit töltenek be a külső szerverek — és mihez nem férnek hozzá?</span>
              </div>
              {isIndie2Go ? (
                <>
                  <p>
                    A játék keretrendszere, a logók és a háttérzene közvetlenül az <strong>Indie 2 Go</strong> játékportál szervereiről töltődnek be. Külső CDN-ről csupán a betűtípusok (Bunny Fonts) és az ikonok (cdnjs) érkeznek — <strong>ezek a CDN-szolgáltatók nem férnek hozzá a játékállapothoz, a mentéseidhez vagy a belső játékbeli eseményeidhez.</strong> A csengők, hangeffektek és a díjátadó fanfár a saját böngésződben generálódnak (Web Audio API). A külső erőforrásokat adó szolgáltatókhoz csak a hálózati kézbesítéshez szükséges alap technikai adatok (például IP-cím, böngészőadatok és a kért erőforrás címe) jutnak el.
                  </p>
                  <p>
                    <strong>Jogalap és adattovábbítás (GDPR 6. cikk (1) f), 13. cikk (1) f)):</strong> a statikus fájlok kézbesítése a zavartalan megjelenítés érdekében történik. A betűtípusokat az EU-s (szlovéniai), IP-naplózás nélkül működő <strong>Bunny Fonts</strong> adja. Az Indie 2 Go portál szintjén használt sütikre és adatkezelésre az Indie 2 Go saját adatvédelmi tájékoztatója vonatkozik; az USA-beli CDN-szolgáltatóknál (cdnjs, GitHub forráskód-tárhely) a technikai adatátvitel védelmét az <strong>EU–USA Adatvédelmi Keretrendszer (Data Privacy Framework)</strong> és/vagy az Európai Bizottság általános szerződési feltételei (<strong>SCC</strong>) biztosítják.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    A játék keretrendszere, a logók és a háttérzene közvetlenül a tárhelyszolgáltatótól (Cloudflare Pages, illetve fejlesztői módban GitHub Pages) töltődnek be. Külső CDN-ről csupán a betűtípusok és az ikonok érkeznek — <strong>ezek a szolgáltatók nem férnek hozzá a játékállapothoz, a mentéseidhez vagy a belső játékbeli eseményeidhez.</strong> A csengők, hangeffektek és a díjátadó fanfár a saját böngésződben generálódnak (Web Audio API). A külső erőforrásokat adó szolgáltatókhoz csak a hálózati kézbesítéshez szükséges alap technikai adatok (például IP-cím, böngészőadatok és a kért erőforrás címe) jutnak el, de nem látják a kattintásaidat, az útleveledet, a mentéseidet vagy a <code className="font-mono text-[11px] bg-white px-1 rounded">.json</code> fájljaidat.
                  </p>
                  <p>
                    <strong>Jogalap és adattovábbítás (GDPR 6. cikk (1) f), 13. cikk (1) f)):</strong> a statikus fájlok kézbesítése az üzemeltető jogos érdekén alapul, hogy az oldal gyorsan és hibátlanul jelenjen meg. A betűtípusokat az EU-s (szlovéniai), IP-naplózás nélkül működő <strong>Bunny Fonts</strong> adja. Az USA-beli tárhely- és CDN-szolgáltatóknál (Cloudflare Pages/cdnjs, GitHub Pages) a technikai adatátvitel védelmét az <strong>EU–USA Adatvédelmi Keretrendszer (Data Privacy Framework)</strong> és/vagy az Európai Bizottság általános szerződési feltételei (<strong>SCC</strong>) biztosítják.
                  </p>
                </>
              )}
            </div>
            <div className="space-y-2">
              {providers.map((prov, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-extrabold text-slate-900">{prov.name}</span>
                    <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${
                      prov.kind.startsWith('Éles')
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : prov.kind.startsWith('EU')
                        ? 'bg-teal-100 text-teal-800 border-teal-300'
                        : (prov.kind.toLowerCase().includes('dev') || prov.kind.toLowerCase().includes('kísérleti'))
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-blue-100 text-mo-blue border-blue-200'
                    }`}>
                      {prov.kind}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-700 font-semibold">{prov.role}</div>
                  {prov.note && (
                    <div className={`text-[11px] border rounded px-2 py-1 font-semibold ${
                      prov.kind.startsWith('EU')
                        ? 'text-teal-900 bg-teal-50 border-teal-200'
                        : 'text-amber-900 bg-amber-50 border-amber-200'
                    }`}>
                      <i className={`fa-solid mr-1 ${
                        prov.kind.startsWith('EU')
                          ? 'fa-shield-halved text-teal-700'
                          : 'fa-code-branch text-amber-700'
                      }`}></i>
                      {prov.note}
                    </div>
                  )}
                  <div className="text-[10px] text-slate-500">{prov.contact}</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px]">
                    <a
                      href={prov.privacyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline text-mo-blue hover:text-mo-blue-dark font-bold break-all"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square text-[9px] shrink-0"></i>
                      <span>Adatkezelési tájékoztató: {prov.privacyLabel}</span>
                    </a>
                    {prov.secondaryUrl && (
                      <a
                        href={prov.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline text-mo-blue hover:text-mo-blue-dark font-bold break-all"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square text-[9px] shrink-0"></i>
                        <span>CDN / hálózati szolgáltató: {prov.secondaryLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-slate-500 rounded p-3.5 space-y-1.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-user-shield text-slate-600"></i>
              <span>4. Szimuláció, adattörlés, jogaid és panaszlehetőség</span>
            </div>
            <p>
              A beépített KAÜ / DÁP belépés és az Állampolgári Útlevél csak szatirikus játék és szimuláció: valódi azonosítás vagy hatósági adatkezelés nem történik. A böngészőben tárolt mentéseket bármikor egy kattintással törölheted a böngésző oldaladatainak (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">localStorage</code> és <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">sessionStorage</code>) kiürítésével, vagy inkognitó módban játszva.
            </p>
            <p>
              <strong>Jogaid és panasztétel (GDPR 13. cikk (2), 77. cikk):</strong> mivel szerveroldalon nem tárolok rólad látogatói adatokat, a saját mentéseid felett közvetlenül te rendelkezel. Ha e-mailben írsz nekem (<a href="mailto:hagagergo@gmail.com" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">hagagergo@gmail.com</a>), a levelezéseddel kapcsolatban kérhetsz tájékoztatást, törlést vagy tiltakozhatsz az adatkezelés ellen. Panasz esetén a <strong>Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH)</strong> fordulhatsz (1055 Budapest, Falk Miksa utca 9–11. • e-mail:{' '}
              <a href="mailto:ugyfelszolgalat@naih.hu" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">ugyfelszolgalat@naih.hu</a> • web:{' '}
              <a href="https://www.naih.hu" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">www.naih.hu</a>), illetve bírósághoz is fordulhatsz.
            </p>
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded p-3.5 space-y-1.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-gavel text-amber-700"></i>
              <span>5. Paródia jelleg, állami jelképek mellőzése és jogi álláspont</span>
            </div>
            <p>
              A <strong>Kormányablak Szimulátor</strong> nem hivatalos, ingyenes, non-profit és reklámmentes szatirikus játék (paródia). A főoldal felső tájékoztató sávja és a <strong>JÁTÉK INDÍTÁSA</strong> felirat első pillantásra egyértelművé teszi a játék jelleget, valódi ügyintézés vagy adatgyűjtés pedig nem történik.
            </p>
            <p>
              <strong>Álláspontom a valós közigazgatási nevek (és a valódi állami szimbólumok mellőzésének) jogszerűségéről:</strong> a közismert intézmény- és rendszermegnevezésekre való hivatkozás megtévesztést kizáró, nem kereskedelmi paródia és stílusutánzat céljából történik (<em>1999. évi LXXVI. törvény (Szjt.) 34/A. §</em>). Ezzel szemben <strong>Magyarország hivatalos címere és eredeti állami logói egyáltalán nem szerepelnek az oldalon</strong> — minden grafika saját készítésű paródia-alkotás (pecsétnyomó, dosszié-korona, iratköteges csiga), így a <em>2011. évi CCII. törvény</em> rendelkezései tiszteletben maradnak.
            </p>
            <p>
              <strong>Jóhiszemű kapcsolatfelvétel:</strong> bármely jogosult észrevétele, kérdése vagy kifogása esetén a{' '}
              <a href="mailto:hagagergo@gmail.com" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">hagagergo@gmail.com</a>{' '}
              címen gyorsan és együttműködően intézkedem.
            </p>
          </div>

          <div className="bg-white border border-slate-200 border-l-4 border-l-indigo-600 rounded p-3.5 space-y-1.5 shadow-sm">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <i className="fa-solid fa-scale-balanced text-indigo-600"></i>
              <span>6. Licencek, források és háttérzene</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-700">
              <li>
                <strong>A projekt forráskódja (Kormányablak Szimulátor):</strong>{' '}
                <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                  PolyForm Noncommercial License 1.0.0
                </a>{' '}
                (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">PolyForm-Noncommercial-1.0.0</code>) — személyes, oktatási és nem kereskedelmi célra szabadon használható; kereskedelmi felhasználás Haga Gergely külön engedélye nélkül tilos.
              </li>
              <li>
                <strong>Háttérzene:</strong>{' '}
                <a href="https://pixabay.com/music/beats-lofi-study-calm-peaceful-chill-hop-112191/" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                  Lofi Study — Calm Peaceful Chill Hop (Pixabay)
                </a>{' '}
                (Pixabay Content License — a projekt saját tárhelyéről, helyi assetként kiszolgálva).
              </li>
              <li>
                <strong>Céges buli minijáték zene (CC BY 4.0):</strong>{' '}
                <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200091" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                  „Disco con Tutti”
                </a>{' '}
                — Kevin MacLeod (incompetech.com), Licensed under Creative Commons:{' '}
                <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                  By Attribution 4.0 License (CC BY 4.0)
                </a>
                .
              </li>
              <li>
                <strong>Hangeffektek, díjátadó fanfár és grafikák:</strong> a csengők, hangeffektek és a díjátadó fanfár beépített Web Audio API hangok; a szatirikus paródia-címer és a logók (<code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logo_vertical.svg</code>, <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logo_horizontal.png</code>, <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logocimer.png</code>, <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">logopic.png</code>) saját készítésű alkotások.
              </li>
              <li>
                <strong>Font Awesome 6.4.0 Free</strong> (© Fonticons, Inc.): az ikonok{' '}
                <a href="https://fontawesome.com/license/free" target="_blank" rel="noopener noreferrer" className="underline text-mo-blue hover:text-mo-blue-dark font-bold">
                  CC BY 4.0
                </a>, a betűkészletek SIL OFL 1.1, a kódok MIT licenc alatt jelennek meg.
              </li>
              <li>
                <strong>Keretrendszerek és betűtípusok:</strong> React 18 &amp; ReactDOM 18 (MIT), Vite (MIT), Tailwind CSS (MIT) helyileg csomagolva, valamint Open Sans (SIL OFL 1.1) és Roboto Mono (Apache License 2.0) a Bunny Fonts EU-s szolgáltatásából.
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-300 rounded p-3 text-amber-950 font-semibold italic flex items-start gap-2">
            <i className="fa-solid fa-mug-hot text-amber-700 mt-0.5 shrink-0"></i>
            <span>
              Megjegyzés: a játékban lefőzött hivatali kávé kizárólag digitális, így valódi koffeint és kalóriát nem tartalmaz — az ügyfelek türelmét viszont így is csak ez menti meg, ráadásul még sorszámot sem kell húznod ahhoz, hogy elolvasd ezt a tájékoztatót!
            </span>
          </div>
        </div>

        {privacyReadUnlocked && (
          <div className="px-3.5 py-2 bg-emerald-50 border-t border-emerald-200 flex items-center justify-center gap-2 text-[11px] font-extrabold text-emerald-900 shrink-0">
            <i className="fa-solid fa-trophy text-amber-500"></i>
            <span>Kitüntetés feloldva: „Ügyvédjelölt”</span>
          </div>
        )}

        <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span className="text-[10px] text-slate-500 hidden sm:inline">Billentyűzetről az <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">Esc</kbd> gombbal is bezárható.</span>
          <div className="flex items-center gap-2 ml-auto">
            {onMarkRead && (privacyReadUnlocked || scrolledToBottom) && (
              <button
                type="button"
                onClick={onMarkRead}
                disabled={privacyReadUnlocked}
                className={`font-bold text-xs py-1.5 px-4 rounded flex items-center gap-1.5 transition-colors animate-fade-in ${
                  privacyReadUnlocked
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm a11y-invert'
                }`}
              >
                <i className={`fa-solid ${privacyReadUnlocked ? 'fa-circle-check' : 'fa-check'}`}></i>
                <span>{privacyReadUnlocked ? 'Elolvasva ✓' : 'Elolvastam'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="bg-mo-blue hover:bg-mo-blue-dark text-white font-bold text-xs py-1.5 px-5 rounded"
            >
              Bezárás
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export const CHALLENGE_SCENARIOS = [
  {
    id: 'bankruptcy_brink',
    title: 'Csőd szélén!',
    subtitle: 'Rendkívüli kincstári konszolidációs terv',
    difficulty: 'Nehéz',
    badgeClass: 'bg-red-100 text-red-900 border-red-300',
    icon: 'fa-life-ring',
    targetDays: 3,
    startMoney: 18000,
    startReputation: 62,
    startDesks: 3,
    startHired: 3,
    startInsolvencyDays: 1,
    unlockedCategories: [1, 2],
    openHour: 8,
    closeHour: 16,
    forcedDailyEventId: null,
    goalSummary: 'Tarts ki 3 munkanapon át csőd nélkül, és zárd a 3. napot pozitív egyenleggel (levonások után ≥ 0 Ft)!',
    rules: {
      requirePositiveFinalBalance: true
    }
  },
  {
    id: 'summer_heatwave',
    title: 'Hőhullám a Kormányablakban',
    subtitle: '40 fokos kánikula leállt klímával és panaszkodókkal',
    difficulty: 'Közepes',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-400',
    icon: 'fa-temperature-high',
    targetDays: 2,
    startMoney: 65000,
    startReputation: 74,
    startDesks: 3,
    startHired: 3,
    startInsolvencyDays: 0,
    unlockedCategories: [1, 2],
    openHour: 8,
    closeHour: 16,
    forcedDailyEventId: 'HEATWAVE',
    complaintMult: 2.2,
    goalSummary: 'Teljesíts 2 kánikulai munkanapot legalább 78% elégedettséggel és összesen legfeljebb 3 távozóval!',
    rules: {
      minFinalReputation: 78,
      maxTotalWalkouts: 3
    }
  },
  {
    id: 'tv_marathon',
    title: 'Élő Adásban a Hivatal!',
    subtitle: 'Forog a városi tévé és egymást érik a rohamok',
    difficulty: 'Közepes',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
    icon: 'fa-video',
    targetDays: 2,
    startMoney: 90000,
    startReputation: 80,
    startDesks: 4,
    startHired: 4,
    startInsolvencyDays: 0,
    unlockedCategories: [1, 2, 7],
    openHour: 8,
    closeHour: 16,
    forcedDailyEventId: 'LOCAL_TV_CREW',
    trafficMult: 1.25,
    goalSummary: 'Forog a Helyi TV! Szolgálj ki legalább 65 ügyfelet 2 nap alatt, és zárd a 2. napot 85%+ elégedettséggel!',
    rules: {
      minTotalServed: 65,
      minFinalReputation: 85
    }
  },
  {
    id: 'skeleton_crew',
    title: 'Influenzaszezon',
    subtitle: 'Mindennapos betegszabadság és pultnál tolongó kérdezők',
    difficulty: 'Profi',
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
    icon: 'fa-bed-pulse',
    targetDays: 3,
    startMoney: 55000,
    startReputation: 75,
    startDesks: 4,
    startHired: 3,
    startInsolvencyDays: 0,
    unlockedCategories: [1, 2],
    openHour: 8,
    closeHour: 16,
    guaranteedSickLeave: true,
    justAskingMult: 2.0,
    goalSummary: 'Mindennap lesújt a betegszabadság! Tarts ki 3 munkanapig ≥ 70% elégedettséggel és pozitív záróegyenleggel!',
    rules: {
      minFinalReputation: 70,
      requirePositiveFinalBalance: true
    }
  }
];

export const getChallengeById = (challengeId) =>
  CHALLENGE_SCENARIOS.find(c => c.id === challengeId) || CHALLENGE_SCENARIOS[0];

export const evaluateChallengeProgress = (scenario, state, projectedAfterWages = null) => {
  if (!scenario || !state) {
    return { criteria: [], allMet: false, hardFailed: false, failureReason: '' };
  }
  const rules = scenario.rules || {};
  const balanceToCheck = typeof projectedAfterWages === 'number' ? projectedAfterWages : (state.money || 0);
  const totalWalkouts = state.stats?.totalWalkouts || 0;
  const totalServed = state.stats?.totalServed || 0;
  const rep = state.reputation ?? 0;

  const criteria = [
    {
      id: 'days',
      label: `Munkanapok teljesítése (${scenario.targetDays} nap)`,
      done: (state.day || 1) >= scenario.targetDays,
      failed: false,
      status: `${Math.min(state.day || 1, scenario.targetDays)}/${scenario.targetDays} nap`
    }
  ];

  let hardFailed = false;
  let failureReason = '';

  if (rules.requirePositiveFinalBalance) {
    const ok = balanceToCheck >= 0;
    criteria.push({
      id: 'balance',
      label: 'Pozitív egyenleg levonások után (≥ 0 Ft)',
      done: ok,
      failed: (state.day || 1) >= scenario.targetDays && !ok,
      status: `${balanceToCheck.toLocaleString()} Ft`
    });
  }

  if (typeof rules.minFinalReputation === 'number') {
    const ok = rep >= rules.minFinalReputation;
    criteria.push({
      id: 'reputation',
      label: `Min. ${rules.minFinalReputation}% elégedettség`,
      done: ok,
      failed: (state.day || 1) >= scenario.targetDays && !ok,
      status: `${rep}%`
    });
  }

  if (typeof rules.minTotalServed === 'number') {
    const ok = totalServed >= rules.minTotalServed;
    criteria.push({
      id: 'served',
      label: `Min. ${rules.minTotalServed} lezárt ügyirat összesen`,
      done: ok,
      failed: (state.day || 1) >= scenario.targetDays && !ok,
      status: `${totalServed}/${rules.minTotalServed} db`
    });
  }

  if (typeof rules.maxTotalWalkouts === 'number') {
    const ok = totalWalkouts <= rules.maxTotalWalkouts;
    if (!ok) {
      hardFailed = true;
      failureReason = `Túllépte a megengedett távozó ügyfelek számát (${totalWalkouts}/${rules.maxTotalWalkouts} fő).`;
    }
    criteria.push({
      id: 'walkouts',
      label: `Max. ${rules.maxTotalWalkouts} távozó ügyfél`,
      done: ok,
      failed: !ok,
      status: `${totalWalkouts}/${rules.maxTotalWalkouts} fő`
    });
  }

  const allMet = !hardFailed && criteria.every(c => c.done);
  if (!hardFailed && (state.day || 1) >= scenario.targetDays && !allMet) {
    const failedCrit = criteria.find(c => !c.done);
    if (failedCrit) {
      failureReason = `Nem teljesült a célkitűzés: ${failedCrit.label} (${failedCrit.status}).`;
    }
  }

  return { criteria, allMet, hardFailed, failureReason };
};

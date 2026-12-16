(() => {
  const statuses = Object.freeze({
    'on-track': { label: 'On Track', badge: 'badge-on-track', fill: 'success', severity: 2 },
    'at-risk': { label: 'At Risk', badge: 'badge-at-risk', fill: 'warning', severity: 1 },
    behind: { label: 'Behind', badge: 'badge-behind', fill: 'danger', severity: 0 },
    completed: { label: 'Completed', badge: 'badge-completed', fill: 'success', severity: 3 },
    'not-reported': { label: 'Not reported', badge: 'badge-not-reported', fill: '', severity: 4 }
  });
  const channel = typeof BroadcastChannel === 'function'
    ? new BroadcastChannel('unep-indicator-data')
    : null;

  const applySnapshot = snapshot => {
    if (!snapshot || !snapshot.meta || !Array.isArray(snapshot.indicators)) {
      console.error('Received an invalid indicator data update.');
      return;
    }

    window.IndicatorData = {
      ...window.IndicatorData,
      meta: { ...window.IndicatorData.meta, ...snapshot.meta },
      indicators: snapshot.indicators
    };
    document.dispatchEvent(new CustomEvent('indicator-data-updated'));
  };

  if (channel) {
    channel.addEventListener('message', event => applySnapshot(event.data));
  }

  window.IndicatorDataSync = Object.freeze({
    statusMeta: statuses,
    statusFor(status) {
      return statuses[status] || statuses['not-reported'];
    },
    publish() {
      const { meta, indicators } = window.IndicatorData;
      const snapshot = { meta: { ...meta }, indicators };
      document.dispatchEvent(new CustomEvent('indicator-data-updated'));
      if (channel) {
        channel.postMessage(snapshot);
      } else {
        console.error('Live indicator updates are unavailable in this browser.');
      }
    }
  });
})();

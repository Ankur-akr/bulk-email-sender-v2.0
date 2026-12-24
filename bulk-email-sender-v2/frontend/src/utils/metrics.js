// SES acceptance is measured only over processed recipients.
export function metrics({sent, failed, total}) {
  const processed = sent + failed
  const rate = processed ? Number((100 * sent / processed).toFixed(1)) : null
  return {
    rate,
    label: rate === null ? '—' : rate + '%',
    progress: total ? Math.min(100, Math.floor(100 * processed / total)) : 0,
  }
}

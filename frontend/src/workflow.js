// The six steps a paper goes through, in order. Shared by the top bar and the home screen.
export const WORKFLOW = [
  { key: 'materials', n: 1, label: 'Sources', title: 'Upload the sources', blurb: 'Material and past papers' },
  { key: 'blueprints', n: 2, label: 'Blueprint', title: 'Define the blueprint', blurb: 'One row per question' },
  { key: 'generate', n: 3, label: 'Generate', title: 'Generate questions', blurb: 'Draft, audit, repair' },
  { key: 'review', n: 4, label: 'Review', title: 'Review candidates', blurb: 'Accept, edit or reject' },
  { key: 'bank', n: 5, label: 'Bank', title: 'Question bank', blurb: 'Published, with provenance' },
  { key: 'paper', n: 6, label: 'Paper', title: 'Assemble the paper', blurb: 'Order, check, print' },
]

// A blueprint row stores its outcome as "CO1 Explain …", but an outcome typed in by hand may have
// no code at all. Only a first word that looks like a code is treated as one; otherwise the whole
// text is the outcome and there is no code to show.
const OUTCOME_CODE = /^(?:[A-Za-z]{1,4}[\s-]?)?\d{1,2}[.:)]?$/

export function outcomeParts(text) {
  const words = (text || '').trim().split(/\s+/)
  if (words.length > 1 && OUTCOME_CODE.test(words[0])) {
    return { code: words[0].replace(/[.:)]$/, ''), rest: words.slice(1).join(' ') }
  }
  return { code: '', rest: (text || '').trim() }
}

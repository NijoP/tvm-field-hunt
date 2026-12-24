/**
 * The dashboard never shows ratings, review counts or a business's revenue, but the research text contains them.
 * This removes those figures (not the sentences around them) from text on its way into public/data.
 * The files in the repository are not changed.
 */
const HIDDEN = '[figure hidden]'
const CONTEXT =
  /\brat(?:ed|ing|ings)\b|\breviews?\b|\breviewers?\b|\bstars?\b|-star\b|justdial|threebestrated|\bvotes\b|tripadvisor|kayak|ixigo|expedia|trip\.com|booking\.com|wanderlog|zomato|swiggy|scores?\b/i
const COUNT = String.raw`(?:about |around |roughly |over |only )?\d[\d,]*(?:\.\d+)?K?\+?`

function maskLine(line) {
  // Keep URLs intact: they hold ids and coordinates that look like figures.
  const urls = []
  let s = line.replace(/https?:\/\/[^\s)|]+/g, (u) => `\u0000${urls.push(u) - 1}\u0000`)

  // Payback arithmetic is about our offer, not about their ratings.
  if (CONTEXT.test(s) && !/^\|\s*Priority\s*\||break-even|payback \(/i.test(s)) {
    s = s
      // 4.2/5, 7.9/10, 8/10
      .replace(/(?<![\d.,₹$])\d{1,2}(?:\.\d+)?\s?(?:\/|out of )\s?(?:5|10)\b(?!\s*(?:km|days|months|%))/g, HIDDEN)
      // 1,234 (Google) reviews, 55 five-star, 23% four-star, 33 comments
      .replace(
        new RegExp(
          String.raw`(?<![\d.,₹$])\d[\d,]*(?:\.\d+)?(?:K\+?|%|\+)?(?:\s(?:to|-|and)\s\d[\d,]*)?\s+(?:[A-Za-z]+\s){0,2}?(?:reviews?|ratings?|comments|votes|(?:one|two|three|four|five)-stars?\b)`,
          'gi',
        ),
        (m) => /^20\d\d\s/.test(m) ? m : HIDDEN + ' ' + m.replace(/^[\d,.K+%\s]*(?:(?:to|-|and)\s[\d,]+)?\s*/i, ''),
      )
      // 4.2, 3.7 to 3.8: one decimal place, no unit after it
      .replace(
        /(?<![\d.,₹$/x]|[₹$]\s)\b(?:10|\d)\.\d(?!\d|,\d|\.\d)(?!\s?(?:%|km\b|m\b|lakh|crore|months?|hours?|T\b|tesla|times|x\b|kg|years?|litres?))/gi,
        HIDDEN,
      )
      .replace(/(?<![\d.,₹$])\b\d\.\d\d(?= from | rating| on Google)/g, HIDDEN)
      .replace(/(?<![\d.,₹$-])\b[1-5](?=(?: or [1-5])? stars?\b)/g, HIDDEN)
      .replace(/(rated \()\d(\))/g, `$1${HIDDEN}$2`)
      .replace(/\b(rated|rating of|rating is|rating was)\s+(?:about\s+)?\d+(?!\d*\s*(?:km|m\b))/gi, `$1 ${HIDDEN}`)
      // "[figure hidden] from 1,472", "[figure hidden] (803)", "against 283 shown"
      .replace(new RegExp(String.raw`(\[figure hidden\]\)?(?:/\d+)?(?: on [A-Z][\w.]+)? from )(?:a )?${COUNT}(?!\s*(?:km|m\b))`, 'g'), `$1${HIDDEN}`)
      .replace(/(\[figure hidden\]) \(\d[\d,]*\)/g, `$1 (${HIDDEN})`)
      .replace(/(reviews, against )\d[\d,]*/g, `$1${HIDDEN}`)
      .replace(/(, of which )\d[\d,]*( come from)/g, `$1${HIDDEN}$2`)
      .replace(/\[figure hidden\](?:(?:,? to |-| from |\/)\[figure hidden\])+/g, '[figures hidden]')
  }

  // Company-scale money, and any amount in a sentence about turnover.
  const amount = /(?:₹|Rs\.?\s?)?\s?\d[\d.,]*(?:\s?(?:lakh|crore))?(?:\s?(?:-|to)\s?(?:₹|Rs\.?\s?)?\s?\d[\d.,]*)?\s?crore\b/gi
  s = s.replace(amount, (m) => (m.startsWith(' ') ? ' ' : '') + HIDDEN)
  s = s.replace(/revenue up \d[\d.]*% and net profit up \d[\d.]*%/gi, `revenue and net profit up ${HIDDEN}`)

  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => urls[Number(i)])
}

export function withholdFigures(text) {
  return text
    .split('\n')
    .map(maskLine)
    .join('\n')
}

/** Dossiers also have a Finances section: keep the question to ask the owner, drop the estimate. */
export function withholdDossier(text) {
  const clean = text
    .replace(/\r\n/g, '\n')
    // A legacy field from the abandoned offer, printed in the baseline dossiers.
    .replace(/^Growth levers:.*\n?/gm, '')
    .replace(/(^## 3\. Finances[^\n]*\n)([\s\S]*?)(?=^## )/m, (_, heading, body) => {
      if (/^\s*Not researched\./.test(body)) return heading + body
      const questions = body
        .split('\n')
        .map((l) => l.match(/(?:\*\*|\b)(?:The |One )?question\b.*$/i)?.[0])
        .filter(Boolean)
        .map((q) => q.replace(/\*\*/g, '').trim())
      return (
        heading +
        'Revenue estimates and company filings are not shown in this app. They are in the dossier in the repository.\n\n' +
        questions.map((q) => q + '\n\n').join('')
      )
    })
  return withholdFigures(clean)
}

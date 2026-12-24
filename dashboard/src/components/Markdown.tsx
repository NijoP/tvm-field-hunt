import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useEffect, useMemo, useRef, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useData, type Data } from '../lib/data'
import { resolveLink } from '../lib/links'

const slug = (text: string) => text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-')

function render(source: string, docPath: string, data: Data) {
  const html = marked.parse(source, { async: false, gfm: true })
  const root = DOMPurify.sanitize(html, {
    RETURN_DOM_FRAGMENT: true,
    FORBID_TAGS: ['style', 'form', 'button', 'textarea', 'select', 'iframe', 'img'],
    FORBID_ATTR: ['style', 'id', 'class'],
  }) as DocumentFragment
  for (const h of root.querySelectorAll('h1,h2,h3,h4')) h.id = slug(h.textContent ?? '')
  for (const box of root.querySelectorAll('input')) {
    box.disabled = true
    box.setAttribute('aria-label', box.checked ? 'Done' : 'Not done')
  }
  for (const table of root.querySelectorAll('table')) {
    const head = table.querySelector('thead')
    if (head && !head.textContent?.trim()) head.remove()
    const wrap = document.createElement('div')
    wrap.className = 'table-scroll'
    wrap.tabIndex = 0
    wrap.setAttribute('role', 'region')
    wrap.setAttribute('aria-label', 'Table, scrolls sideways')
    table.replaceWith(wrap)
    wrap.append(table)
  }
  for (const a of root.querySelectorAll('a')) {
    const target = resolveLink(a.getAttribute('href') ?? '', docPath, data)
    if ('to' in target) {
      a.setAttribute('href', target.to)
      a.dataset.app = ''
    } else if ('hash' in target) {
      a.setAttribute('href', `#${target.hash}`)
    } else if ('href' in target) {
      a.setAttribute('href', target.href)
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
    } else {
      const span = document.createElement('span')
      span.className = 'off'
      span.title = target.off
      span.append(...a.childNodes)
      span.insertAdjacentText('beforeend', ` (${target.off.toLowerCase()})`)
      a.replaceWith(span)
    }
  }
  const holder = document.createElement('div')
  holder.append(root)
  return holder.innerHTML
}

export function Markdown({ source, docPath }: { source: string; docPath: string }) {
  const data = useData()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  const html = useMemo(() => render(source, docPath, data), [source, docPath, data])

  const jump = (id: string) => ref.current?.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView({ block: 'start' })
  useEffect(() => {
    if (hash) jump(decodeURIComponent(hash.slice(1)))
  }, [hash, html])

  function onClick(e: MouseEvent) {
    const a = (e.target as Element).closest('a')
    const href = a?.getAttribute('href')
    if (!a || !href || e.metaKey || e.ctrlKey || e.shiftKey) return
    if (href.startsWith('#')) {
      e.preventDefault()
      jump(href.slice(1))
    } else if ('app' in a.dataset) {
      e.preventDefault()
      void navigate(href, { state: { back: true } })
    }
  }
  return <div ref={ref} className="md" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
}

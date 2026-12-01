import { notice } from '../content/notice'

export default function NoticeBar() {
  if (!notice.enabled) return null

  return (
    <div
      role="status"
      className="bg-amber-400 text-black text-center py-3 px-6 font-semibold text-sm"
    >
      {notice.message}
      {notice.link && (
        <>
          {' '}
          <a href={notice.link.href} className="underline underline-offset-2">
            {notice.link.label}
          </a>
        </>
      )}
    </div>
  )
}

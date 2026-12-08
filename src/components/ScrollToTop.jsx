import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** 路由切换时滚回页面顶部（带 hash 的首页锚点除外） */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

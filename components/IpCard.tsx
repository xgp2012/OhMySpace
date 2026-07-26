'use client'

import { useState, useEffect } from 'react'

interface IpData {
  ip: string
  location: string
  isp: string
  asn: string
}

const FALLBACK_APIS = [
  'https://api.ipify.org?format=json',
  'https://api.myip.la/en?json',
  'https://httpbin.org/ip',
]

function formatData(d: any): IpData {
  const parts = [d.country]
  if (d.regionName) parts.push(d.regionName)
  if (d.city) parts.push(d.city)
  return {
    ip: d.query,
    location: parts.join(' · ') || '-',
    isp: d.isp || '',
    asn: d.as || '',
  }
}

export default function IpCard() {
  const [data, setData] = useState<IpData | null>(null)
  const [loadingText, setLoadingText] = useState('获取中...')

  useEffect(() => {
    let cancelled = false

    async function fetchGeo() {
      try {
        const r = await fetch('http://ip-api.com/json/?fields=status,query,country,regionName,city,isp,as,org', { signal: AbortSignal.timeout(5000) })
        const d = await r.json()
        if (d.status === 'success' && d.query) {
          if (!cancelled) setData(formatData(d))
          return
        }
      } catch { }
      fetchIP(0)
    }

    function fetchIP(index: number) {
      if (cancelled) return
      if (index >= FALLBACK_APIS.length) {
        setLoadingText('获取失败')
        return
      }
      fetch(FALLBACK_APIS[index])
        .then((r) => r.json())
        .then((d) => {
          if (cancelled) return
          const ipStr = d.ip || d.origin || ''
          if (ipStr) {
            setData({ ip: ipStr, location: '', isp: '', asn: '' })
          } else {
            fetchIP(index + 1)
          }
        })
        .catch(() => { fetchIP(index + 1) })
    }

    fetchGeo()
    return () => { cancelled = true }
  }, [])

  return (
    <div className="card">
      <p className="card-label">🌐 我的 IP</p>
      {data ? (
        <>
          <div className="flex items-baseline gap-2">
            <p className="text-[28px] max-sm:text-[24px] font-light tracking-[1px]" style={{ color: 'var(--text-primary)' }}>
              {data.ip}
            </p>
          </div>
          <div className="mt-3 space-y-1.5">
            <IpField label="位置" value={data.location} />
            <IpField label="运营商" value={data.isp || '-'} />
            <IpField label="自治系统" value={data.asn || '-'} />
          </div>
        </>
      ) : (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{loadingText}</p>
      )}
    </div>
  )
}

function IpField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-label)', whiteSpace: 'nowrap', minWidth: 52, letterSpacing: '0.5px' }}>
        {label}
      </span>
      <span className="truncate" style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }} title={value}>
        {value}
      </span>
    </div>
  )
}

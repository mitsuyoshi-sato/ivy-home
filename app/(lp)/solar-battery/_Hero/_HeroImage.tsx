'use client'

import { useEffect, useRef } from 'react'

import { motion } from '@/app/motion'

import styles from './_Hero.module.css'

export const _HeroImage = () => {
  const refArea = useRef<HTMLElement>(null)
  const refImgLight = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const a = refArea.current
    const i = refImgLight.current
    let idFrame: number | null = null

    if (
      a &&
      i &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const updateOpacity = () => {
        const rect = a.getBoundingClientRect()
        const heightViewport = window.innerHeight
        const topBrightest = Math.min(
          rect.top + window.scrollY,
          (heightViewport - rect.height) / 2,
        )
        const distance = Math.max(0, Math.abs(rect.top - topBrightest) - 12)
        const distanceFade = Math.min(rect.height, heightViewport) * 0.8
        const progress = Math.max(0, 1 - distance / distanceFade)

        motion.set(i, {
          opacity: (window.innerWidth < 768
            ? progress
            : progress ** 2
          ).toString(),
        })

        idFrame = null
      }

      const handleScroll = () => {
        if (idFrame === null) {
          idFrame = requestAnimationFrame(updateOpacity)
        }
      }
      updateOpacity()
      window.addEventListener('scroll', handleScroll, {
        passive: true,
      })
      window.addEventListener('resize', handleScroll)

      return () => {
        window.removeEventListener('scroll', handleScroll)
        window.removeEventListener('resize', handleScroll)

        if (idFrame !== null) {
          cancelAnimationFrame(idFrame)
        }
      }
    }
  }, [])

  return (
    <div className="relative min-h-[330px] xl:min-h-[720px]">
      <figure ref={refArea} className="absolute inset-0 overflow-hidden">
        <img
          alt="太陽光パネルと蓄電池を備えた住宅"
          className={`${styles.houseImage} absolute inset-0 size-full object-cover object-center`}
          decoding="async"
          fetchPriority="high"
          height="1086"
          src="/images/lp/solar-battery/house-dark.webp"
          width="1448"
        />
        <div
          aria-hidden="true"
          className={`${styles.houseLight} absolute inset-0`}
        >
          <img
            ref={refImgLight}
            alt=""
            className={`${styles.houseImage} absolute inset-0 size-full object-cover object-center`}
            decoding="async"
            fetchPriority="high"
            height="1086"
            src="/images/lp/solar-battery/house-light.webp"
            width="1448"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#f8f9f5] to-transparent xl:block"
        />
      </figure>
    </div>
  )
}

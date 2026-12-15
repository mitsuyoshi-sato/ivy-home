'use client'

import { useEffect, useRef } from 'react'

import { Icon } from '@/components/ui/Icon'
import { LogoText } from '@/components/ui/LogoText'

import { motion } from '../motion'
import { useAnimation } from './AnimationContext'

export default function _OpeningAnimation({
  children,
}: {
  children: React.ReactNode
}) {
  const { setHeroReady } = useAnimation()
  const refContainer = useRef<HTMLDivElement>(null)
  const refDrop = useRef<SVGSVGElement>(null)
  const refLeaf = useRef<SVGSVGElement>(null)
  const refLogo = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const drop = refDrop.current
    const leaf = refLeaf.current
    const logo = refLogo.current
    const container = refContainer.current
    if (!drop || !leaf || !logo || !container) return

    const frame = requestAnimationFrame(() => {
      drop.style.animation = 'drop 2s ease-in'
      timer = window.setTimeout(shakeLeaf, 1000)
    })

    let timer: number
    function shakeLeaf() {
      drop.style.animation = 'none'
      leaf.style.animation = 'shake 0.4s ease-in-out forwards'
      timer = window.setTimeout(moveLogo, 800)
    }

    function moveLogo() {
      motion.to(logo, 1.5, 'out', {
        translateX: `${112 - window.innerWidth / 2}px`,
        translateY: `${49 - window.innerHeight / 2}px`,
        scale: 0.55,
        transformOrigin: 'center center',
      })
      // Start the Hero 300ms before the opening fades, as in the original sequence.
      timer = window.setTimeout(() => {
        setHeroReady(true)
        timer = window.setTimeout(fadeOut, 300)
      }, 1000)
    }

    function fadeOut() {
      motion.to(container, 1.3, 'out', { opacity: 0 })
      motion.set(container, { pointerEvents: 'none' })
      timer = window.setTimeout(() => {
        motion.set(container, { display: 'none' })
      }, 1300)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [setHeroReady])
  return (
    <>
      <div
        ref={refContainer}
        className="fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-500"
      >
        <div ref={refLogo} className="relative w-[200px]">
          <LogoText label="アイビーホームのロゴ" />
          <Icon
            ref={refLeaf}
            className="absolute left-[-18px] top-[-21.61px]"
            fill="#86EFAC"
            name="leaf"
            size={42.4}
            stroke="#166534"
            style={{ transformOrigin: '50% 50%', transformBox: 'fill-box' }}
          />

          <Icon
            ref={refDrop}
            className="absolute left-[-23px] top-[5px] h-[30px] w-[15px] rounded-full"
            fill="skyblue"
            name="droplet"
            stroke="#0ea5e9"
            style={{
              opacity: 0,
            }}
          />
        </div>
      </div>
      {children}
      <style global jsx>{`
        @keyframes shake {
          0% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(12deg);
          }
          50% {
            transform: rotate(-12deg);
          }
          75% {
            transform: rotate(12deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }

        @keyframes drop {
          0% {
            transform: translateY(0px) scaleX(0.5) scaleY(0.5);
          }
          35% {
            transform: translateY(0.5px) scaleX(1.2) scaleY(1.1);
            opacity: 1;
          }
          40% {
            transform: translateY(-5px) scaleX(1) scaleY(1);
            opacity: 1;
          }
          50% {
            transform: translateY(50px) scaleX(0.5) scaleY(0.5);
            opacity: 0;
          }
          100% {
            transform: translateY(50px) scaleX(0.5) scaleY(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )
}

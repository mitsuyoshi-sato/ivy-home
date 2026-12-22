'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import Turnstile, { type BoundTurnstileObject } from 'react-turnstile'

import { motion } from '@/app/motion'
import { cn } from '@/lib/utils'

import { trackLpEvent } from '../_Client/_Analytics'
import { action } from './action'
import { type Schema, schema } from './schema'
import { actionTurnstile } from './turnstile'

export const _ContactForm = (props: { isShikoku: boolean }) => {
  const refSuccess = useRef<HTMLParagraphElement | null>(null)
  const refTurnstile = useRef<BoundTurnstileObject | null>(null)
  const [stateSuccess, setSuccess] = useState(false)
  const [stateTurnstileToken, setTurnstileToken] = useState<string | null>(null)

  useEffect(() => {
    const el = refSuccess.current

    if (el && stateSuccess) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        motion.set(el, { opacity: 1, translateY: '0px' })
      } else {
        motion.set(el, { opacity: 0, translateY: '6px' })
        motion.to(el, 0.8, 'out', { opacity: 1, translateY: '0px' })
      }
    }
  }, [stateSuccess])

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
    reset,
    setError,
    watch,
  } = useForm<Schema>({
    mode: 'onBlur',
    resolver: zodResolver(schema),
    shouldUnregister: true,
    defaultValues: {
      name: '',
      contactMethod: 'phone',
      phone: '',
      email: '',
      ...(!props.isShikoku && { area: 'ehime' }),
      city: '',
      consultationType: 'solar',
      message: '',
    },
  })
  const contactMethod = watch('contactMethod')
  const keyTurnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  return (
    <form
      data-clarity-mask="true"
      noValidate
      onSubmit={handleSubmit(async (data) => {
        clearErrors('root')
        setSuccess(false)

        if (stateTurnstileToken) {
          try {
            const result = await action(data, stateTurnstileToken)

            if (result.success) {
              reset()
              setSuccess(true)
              trackLpEvent('generate_lead')
            }

            if (!result.success) {
              setError('root', { message: result.message })
            }
          } catch {
            setError('root', {
              message:
                '送信処理中に問題が発生しました。時間をおいて、もう一度お試しください。',
            })
          } finally {
            setTurnstileToken(null)

            const t = refTurnstile.current
            if (t) {
              t.reset()
            }
          }
        }

        if (!stateTurnstileToken) {
          setError('root', {
            message:
              'セキュリティ確認が完了していません。少し待ってから再度お試しください。',
          })
        }
      })}
    >
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-x-7">
        <div className="contents">
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex flex-wrap items-center gap-2">
              <label className={__style.label} htmlFor="contact-name">
                お名前
              </label>
              <__RequiredMark />
              <span className="ml-1 text-xs font-normal leading-none text-dark4">
                姓のみでも構いません
              </span>
            </div>
            <input
              id="contact-name"
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={!!errors.name}
              aria-required="true"
              autoComplete="name"
              className={cn(__style.input, errors.name && __style.inputError)}
              placeholder="電気　貯太郎"
              type="text"
              {...register('name')}
            />
            <__ErrorMessage
              id="contact-name-error"
              message={errors.name?.message}
            />
          </div>

          <fieldset className="lg:col-start-1 lg:row-start-2">
            <legend className="flex flex-wrap items-center gap-2">
              <span className={__style.label}>ご希望の連絡方法</span>
              <__RequiredMark />
            </legend>
            <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
              {__optionsContactMethod.map((o) => (
                <__RadioOption
                  key={o.value}
                  id={`contact-method-${o.value}`}
                  label={o.label}
                  value={o.value}
                  {...register('contactMethod')}
                />
              ))}
            </div>
            <__ErrorMessage
              id="contact-method-error"
              message={errors.contactMethod?.message}
            />

            <div aria-live="polite" className="mt-4">
              {contactMethod === 'phone' && (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className={__style.subLabel} htmlFor="contact-phone">
                      電話番号
                    </label>
                    <__RequiredMark />
                    <span className="ml-1 text-xs font-normal leading-none text-dark4">
                      ハイフンなしで入力してください
                    </span>
                  </div>
                  <input
                    id="contact-phone"
                    aria-describedby={
                      errors.phone ? 'contact-phone-error' : undefined
                    }
                    aria-invalid={!!errors.phone}
                    aria-required="true"
                    autoComplete="tel"
                    className={cn(
                      __style.input,
                      errors.phone && __style.inputError,
                    )}
                    inputMode="tel"
                    placeholder="09012345678"
                    type="tel"
                    {...register('phone')}
                  />
                  <__ErrorMessage
                    id="contact-phone-error"
                    message={errors.phone?.message}
                  />
                </div>
              )}
              {contactMethod === 'email' && (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className={__style.subLabel} htmlFor="contact-email">
                      メールアドレス
                    </label>
                    <__RequiredMark />
                  </div>
                  <input
                    id="contact-email"
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    aria-invalid={!!errors.email}
                    aria-required="true"
                    autoComplete="email"
                    className={cn(
                      __style.input,
                      errors.email && __style.inputError,
                    )}
                    inputMode="email"
                    placeholder="example@example.com"
                    type="email"
                    {...register('email')}
                  />
                  <__ErrorMessage
                    id="contact-email-error"
                    message={errors.email?.message}
                  />
                </div>
              )}
            </div>
          </fieldset>
        </div>

        <div className="contents">
          <fieldset className="lg:col-start-2 lg:row-start-1">
            <legend className="flex flex-wrap items-center gap-2">
              <span className={__style.label}>ご相談内容</span>
              <__RequiredMark />
            </legend>
            <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
              {__optionsConsultation.map((o) => (
                <__RadioOption
                  key={o.value}
                  id={`contact-consultation-${o.value}`}
                  label={o.label}
                  value={o.value}
                  {...register('consultationType')}
                />
              ))}
            </div>
            <__ErrorMessage
              id="contact-consultation-error"
              message={errors.consultationType?.message}
            />
          </fieldset>

          <fieldset className="lg:col-start-2 lg:row-start-2">
            <legend className="flex flex-wrap items-center gap-2">
              <span className={__style.label}>お住まいの地域</span>
              <__RequiredMark />
            </legend>
            <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
              {__getOptionsArea(props.isShikoku).map((o) => (
                <__RadioOption
                  key={o.value}
                  id={`contact-area-${o.value}`}
                  label={o.label}
                  value={o.value}
                  {...register('area')}
                />
              ))}
            </div>
            <__ErrorMessage
              id="contact-area-error"
              message={errors.area?.message}
            />
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2">
                <label className={__style.subLabel} htmlFor="contact-city">
                  市区町村
                </label>
                <__OptionalMark />
              </div>
              <input
                id="contact-city"
                aria-describedby={
                  errors.city ? 'contact-city-error' : undefined
                }
                aria-invalid={!!errors.city}
                autoComplete="address-level2"
                className={cn(__style.input, errors.city && __style.inputError)}
                placeholder={props.isShikoku ? 'お住まいの市区町村' : '松山市'}
                type="text"
                {...register('city')}
              />
              <__ErrorMessage
                id="contact-city-error"
                message={errors.city?.message}
              />
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-2 lg:row-start-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className={__style.label} htmlFor="contact-message">
              ご質問・ご要望
            </label>
            <__OptionalMark />
          </div>
          <textarea
            id="contact-message"
            aria-describedby={
              errors.message ? 'contact-message-error' : undefined
            }
            aria-invalid={!!errors.message}
            className={cn(
              __style.input,
              'min-h-36 py-4 leading-7',
              errors.message && __style.inputError,
            )}
            placeholder="例）他社で取った蓄電池の見積もりが〇〇万円でした。内容に見合う金額か相談したいです。"
            {...register('message')}
          />
          <__ErrorMessage
            id="contact-message-error"
            message={errors.message?.message}
          />
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center">
        {keyTurnstile && (
          <Turnstile
            action={actionTurnstile}
            sitekey={keyTurnstile}
            onError={() => {
              setTurnstileToken(null)
            }}
            onExpire={() => {
              setTurnstileToken(null)
            }}
            onTimeout={() => {
              setTurnstileToken(null)
            }}
            onVerify={(token, controllerTurnstile) => {
              refTurnstile.current = controllerTurnstile
              setTurnstileToken(token)
            }}
            appearance="interaction-only"
          />
        )}
        {!keyTurnstile && (
          <p className="text-sm font-semibold text-red-700" role="alert">
            現在フォームを利用できません。時間をおいて再度お試しください。
          </p>
        )}
        <p className="mt-8 text-xs leading-6 text-dark5 sm:text-sm">
          送信することで、
          <Link
            className="font-semibold text-ivy7 underline decoration-ivy7/40 underline-offset-4 transition-colors hover:text-ivy6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivy6"
            href="/privacy"
          >
            プライバシーポリシー
          </Link>
          に同意したものとします。
        </p>
      </div>
      <button
        aria-busy={isSubmitting}
        className="group mt-5 inline-flex min-h-16 w-full items-center justify-center rounded-md border border-ivy8 bg-ivy8 px-5 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-ivy7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivy6 sm:text-base"
        disabled={isSubmitting || !keyTurnstile}
        type="submit"
      >
        {isSubmitting && (
          <>
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            <span className="sr-only">送信中</span>
          </>
        )}
        {!isSubmitting && (
          <>
            お問い合わせ内容を送信する
            <ArrowRight
              aria-hidden="true"
              className="ml-4 size-5 transition-transform group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <div className="mt-3 min-h-6 text-center">
        {stateSuccess && (
          <p
            ref={refSuccess}
            aria-live="polite"
            className="text-sm font-medium leading-relaxed text-green-700"
          >
            送信が完了しました。1~3営業日以内に担当者からご連絡いたします。
          </p>
        )}
        {errors.root?.message && (
          <p
            aria-live="assertive"
            className="text-sm font-medium leading-relaxed text-red-600"
            role="alert"
          >
            {errors.root.message}
          </p>
        )}
      </div>
    </form>
  )
}

const __RequiredMark = () => {
  return (
    <>
      <span
        aria-hidden="true"
        className="text-sm font-semibold leading-none text-red-600"
      >
        *
      </span>
      <span className="sr-only">必須</span>
    </>
  )
}

const __OptionalMark = () => {
  return (
    <span className="text-xs font-normal leading-none text-dark4">
      （任意）
    </span>
  )
}

const __ErrorMessage = (props: { id: string; message?: string }) => {
  return (
    <p
      id={props.id}
      aria-live="polite"
      className="mt-0.5 min-h-[1lh] text-xs leading-relaxed text-red-600"
      role={props.message ? 'alert' : undefined}
    >
      {props.message}
    </p>
  )
}

const __RadioOption = (
  props: {
    id: string
    label: string
    value: string
  } & UseFormRegisterReturn,
) => {
  const { id, label, ...inputProps } = props

  return (
    <label
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap py-2 text-sm font-semibold text-dark7 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ivy6 hover:text-ivy7"
      htmlFor={id}
    >
      <input
        id={id}
        className="size-5 shrink-0 accent-ivy7"
        style={{ appearance: 'auto' }}
        type="radio"
        {...inputProps}
      />
      <span>{label}</span>
    </label>
  )
}

const __style = {
  input:
    'mt-3 min-h-14 w-full rounded-lg !border !border-solid !border-ivy6/50 bg-white px-4 py-3 text-base text-dark8 shadow-[0_4px_14px_rgba(21,50,35,0.04)] transition-[border-color,box-shadow] placeholder:text-dark2 focus:!border-ivy6 focus:shadow-[0_0_0_3px_rgba(26,101,62,0.1)] focus-visible:outline-none',
  inputError:
    '!border-red-600 focus:!border-red-600 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.12)]',
  label: 'text-sm font-semibold text-dark8 sm:text-base',
  note: 'mt-2 text-xs leading-relaxed text-dark4',
  subLabel: 'text-xs font-semibold text-dark6 sm:text-sm',
} as const

const __optionsContactMethod = [
  { label: '電話', value: 'phone' },
  { label: 'メール', value: 'email' },
] as const

const __getOptionsArea = (isShikoku: boolean) => [
  { label: '愛媛県', value: 'ehime' },
  { label: '高知県', value: 'kochi' },
  ...(isShikoku
    ? [
        { label: '香川県', value: 'kagawa' },
        { label: '徳島県', value: 'tokushima' },
      ]
    : []),
  { label: 'その他', value: 'other' },
]

const __optionsConsultation = [
  { label: '太陽光', value: 'solar' },
  { label: '蓄電池', value: 'battery' },
  { label: '太陽光・蓄電池の両方', value: 'both' },
  { label: 'その他', value: 'other' },
] as const

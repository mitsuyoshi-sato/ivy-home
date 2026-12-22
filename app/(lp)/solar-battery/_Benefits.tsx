import {
  Check,
  HandCoins,
  MapPin,
  Plus,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react'

import { _RevealItems } from './components/_RevealItems'

export const _Benefits = (props: { isShikoku: boolean }) => {
  return (
    <>
      <section
        aria-label="Ivy Homeの実績とサポート"
        className="mx-auto w-full max-w-[1600px] bg-[linear-gradient(110deg,#091b13_0%,#11271c_52%,#0b1e15_100%)] text-white"
      >
        <div className="mx-auto grid w-full max-w-[1240px] px-5 sm:px-8 lg:grid-cols-3 lg:px-10">
          {__getItemsTrust(props.isShikoku).map((i) => (
            <div
              key={i.label}
              className="relative flex min-h-36 flex-col items-center justify-center border-b border-white/15 px-5 py-6 text-center last:border-b-0 lg:min-h-[158px] lg:border-b-0 lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:h-16 lg:after:w-px lg:after:-translate-y-1/2 lg:after:bg-white/20 lg:last:after:hidden"
            >
              <div className="flex items-center justify-center gap-3">
                <i.icon
                  aria-hidden="true"
                  className="size-6 shrink-0 text-[#8e9b55]"
                  strokeWidth={1.6}
                />
                <p className="text-xs font-semibold tracking-[0.08em] text-white/80">
                  {i.label}
                </p>
              </div>
              <p className="mt-2 flex items-baseline justify-center whitespace-nowrap font-semibold tracking-[0.02em]">
                {i.prefix && <span className="mr-1 text-xl">{i.prefix}</span>}
                <span className={i.classValue}>{i.value}</span>
                {i.suffix && <span className="ml-1 text-lg">{i.suffix}</span>}
              </p>
              <p className="mt-2 text-[10px] text-white/60 sm:text-xs">
                {i.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="simulation"
        className="scroll-mt-24 bg-[#fcfcfa] px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-ivy7">
              BETTER LIVING
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-relaxed tracking-[0.06em] text-dark8 sm:text-3xl">
              導入すると、暮らしはこんなに変わります
            </h2>
          </div>

          <_RevealItems className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-7">
            <div className="rounded-xl border border-[#ecebe5] bg-white px-4 py-8 text-center shadow-[0_18px_48px_rgba(21,50,35,0.12)] sm:px-6">
              <p className="text-base font-semibold text-dark7 sm:text-lg">
                年間シミュレーション例
                <span className="block text-xs font-normal leading-tight text-dark5 sm:text-sm">
                  （太陽光4.6kW ＋ 蓄電池10kWh）
                </span>
              </p>
              <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-5">
                <div className="justify-self-end">
                  <p className="text-xs text-dark5">導入前の電気代</p>
                  <p className="mt-1 whitespace-nowrap text-lg font-semibold text-dark8 sm:text-2xl">
                    <span className="mr-0.5 text-xs font-normal text-dark5">
                      約
                    </span>
                    341,340
                    <span className="ml-0.5 text-xs">円 / 年</span>
                  </p>
                </div>
                <TrendingDown
                  aria-hidden="true"
                  className="size-5 text-ivy7 sm:size-6"
                  strokeWidth={2}
                />
                <div className="justify-self-start">
                  <p className="text-xs text-dark5">導入後の電気代</p>
                  <p className="mt-1 whitespace-nowrap text-lg font-semibold text-dark8 sm:text-2xl">
                    <span className="mr-0.5 text-xs font-normal text-dark5">
                      約
                    </span>
                    120,000
                    <span className="ml-0.5 text-xs">円 / 年</span>
                  </p>
                </div>
              </div>
              <p className="mt-3 inline-block rounded-md bg-ivy7/10 px-3 py-1 text-sm font-semibold text-ivy7">
                約
                <strong className="text-base font-bold sm:text-lg">
                  221,340
                </strong>
                円を削減
              </p>

              <Plus
                aria-hidden="true"
                className="mx-auto mt-4 size-4 text-ivy7"
              />
              <p className="mt-2 inline-block rounded-md bg-ivy7/10 px-3 py-1 text-sm font-semibold text-ivy7">
                売電収入 約
                <strong className="text-base font-bold sm:text-lg">
                  28,416
                </strong>
                円
              </p>
              <div className="mt-4 rounded-md bg-[#fff4c9]/70 px-3 py-4">
                <p className="text-sm font-semibold text-dark8 sm:text-base">
                  年間の経済効果
                </p>
                <p className="mt-1 text-sm font-semibold text-dark8 sm:text-base">
                  約<strong className="mx-1 text-3xl">249,756</strong>円
                </p>
              </div>
              <p className="mt-3 text-left text-[10px] leading-relaxed text-dark4">
                ※表示金額はシミュレーションの一例です。地域の日照時間や屋根の向きなどによって結果は異なります。
              </p>
            </div>

            <ul className="grid auto-rows-fr overflow-hidden rounded-xl border border-[#ecebe5] bg-white shadow-[0_18px_48px_rgba(21,50,35,0.12)]">
              {__itemsBenefit.map((i) => (
                <li
                  key={i}
                  className="flex min-h-[88px] items-center gap-4 border-b border-[#ecebe5] px-6 py-5 text-sm font-medium leading-relaxed text-dark7 last:border-b-0 sm:px-8 sm:text-base"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ivy7 text-white">
                    <Check
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={3}
                    />
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </_RevealItems>
        </div>
      </section>
    </>
  )
}

const __getItemsTrust = (isShikoku: boolean) => [
  {
    icon: HandCoins,
    classValue: 'text-[34px] leading-none sm:text-[38px]',
    label: '施工実績',
    note: '※2026年8月時点',
    prefix: '',
    suffix: '件以上',
    value: '250',
  },
  {
    icon: MapPin,
    classValue: 'text-[27px] leading-none sm:text-[30px]',
    label: isShikoku ? 'ご相談エリア' : '対応エリア',
    note: isShikoku
      ? '愛媛本社・高知支店からお伺いします'
      : '四国エリアもご相談可能',
    prefix: '',
    suffix: '',
    value: isShikoku ? '四国4県' : '愛媛県・高知県',
  },
  {
    icon: ShieldCheck,
    classValue: 'text-[34px] leading-none sm:text-[38px]',
    label: '安心の保証・サポート',
    note: '対面でのサポートを大切にしています',
    prefix: '最長',
    suffix: '年保証',
    value: '35',
  },
]

const __itemsBenefit = [
  '電気を自宅でつくるから、電気代が大幅に削減',
  '昼につくった電気を蓄電池にためて、夜にも活用',
  '停電時も電気が使えて安心',
  '売電収入が家計費のプラスに',
  '環境にやさしい暮らしで、未来に貢献',
] as const

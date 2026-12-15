import type { Metadata } from 'next'

import { getContentSummaries } from '@/app/data/contentApi'
import { serializeJsonLd } from '@/app/data/jsonLd'
import { dataOrganization } from '@/app/data/organization'

import { Hero } from '../../../components/Hero'
import { _CampaignSection } from './_CampanySection'
import { _ContentsSection } from './_ContentsSection'
import { _RecruitsSection } from './_RecruitsSection'
import { _ServicesSection } from './_ServicesSection'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const Page = async () => {
  const data = (
    await Promise.all([
      getContentSummaries('news'),
      getContentSummaries('column'),
      getContentSummaries('work'),
    ])
  )
    .flat()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(dataOrganization),
        }}
        id="local-business-home"
        type="application/ld+json"
      />
      <Hero
        overlayHidden
        description="愛媛・高知に根ざし、太陽光発電・蓄電池・エコキュートを手がけています。"
        image={{
          src: '/home-poster.jpg',
          alt: '屋根にソーラーパネルを設置している住宅',
        }}
        title={
          <>
            <span className="block">住まいから、</span>
            <span className="block">暮らしを豊かに。</span>
          </>
        }
        video={{
          src: '/videos/home-hero.mp4',
          alt: '屋根にソーラーパネルを設置している住宅',
        }}
      />
      <section className="w-full bg-cleam" id="company">
        <_CampaignSection />
      </section>
      <_ServicesSection />
      <section className="w-full bg-cleam" id="news">
        <_ContentsSection contents={data} />
      </section>
      <_RecruitsSection />
    </>
  )
}

export default Page

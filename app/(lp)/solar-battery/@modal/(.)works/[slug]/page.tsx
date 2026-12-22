import { notFound } from 'next/navigation'

import { _WorkDetail } from '../../../_WorkDetail'
import type { AreaSearchParams } from '../../../area'
import { areaShikoku } from '../../../area'
import { data, isWorksPublished } from '../../../works'

const Page = async (props: {
  params: Promise<{ slug: string }>
  searchParams: AreaSearchParams
}) => {
  const { slug } = await props.params
  const item = data.find((w) => w.slug === slug)

  if (!isWorksPublished || !item) {
    notFound()
  }

  return (
    <_WorkDetail
      item={item}
      heading="h2"
      isShikoku={(await props.searchParams).area === areaShikoku}
    />
  )
}

export default Page

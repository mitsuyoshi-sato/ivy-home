export type Work = {
  slug: string
  number: string
  title: string
  image: { src: string; alt: string } | null
  overview: {
    customer: string | null
    age: string
    family: string
    area: string
    solar: string | null
    battery: string | null
  }
  challenge: string
  proposal: string
  outcome: string
}

const __dataSample: readonly Work[] = [
  {
    slug: 'solar-and-battery',
    number: '01',
    title: '電気代の値上げも、停電時も安心！',
    image: {
      src: '/images/lp/solar-battery/solar-panel-installation.webp',
      alt: '住宅の屋根に設置された太陽光パネル',
    },
    overview: {
      customer: 'T様',
      age: '30代',
      family: '3人家族',
      area: '愛媛県松山市',
      solar: '太陽光パネル Qcells 5.8kW',
      battery: '蓄電池 京セラ 全負荷 11kWh',
    },
    challenge:
      '以前にも太陽光パネルの設置を検討されたそうですが、初期費用が高く、電気代の削減などで費用を回収できる見通しが立たなかったため、導入を見送られました。今回は、費用に見合う効果が期待でき、災害時の停電にも備えられるのであれば、改めて検討したいとご相談いただきました。',
    proposal:
      '寄棟（よせむね）屋根の複数の面を活用し、合計5.8kWの太陽光パネルを設置しました。日中にまとまった発電量が見込めたため、ご家庭の電気の使い方と照らし合わせ、余った電気を夕方以降にも活用できるよう、容量にゆとりのある11kWhの蓄電池をご提案しました。',
    outcome:
      '電気料金の値上げにも、以前ほど不安を感じなくなったそうです。停電のときも、蓄電池の電気が使えるのは心強いとのお声をいただきました。',
  },
  {
    slug: 'iyo-battery',
    number: '02',
    title:
      '売電開始から１０年。蓄電池で、発電した電気を夜に使い、電気代を抑える効果を実感できました！',
    image: {
      src: '/images/lp/solar-battery/battery-installation.webp',
      alt: '室内に設置された京セラの家庭用蓄電池',
    },
    overview: {
      customer: 'K様',
      age: '50代',
      family: '2人家族',
      area: '愛媛県伊予市',
      solar: null,
      battery: '家庭用蓄電池 5.5kWh',
    },
    challenge:
      '太陽光パネルを13年お使いのお客さま。10年間の固定価格での売電期間が終わり、売電単価が下がったため、パワコンが故障したら太陽光パネルも取り外そうかと考えていらっしゃいました。',
    proposal:
      '売電単価が下がっても、発電した電気をご自宅で使うことで電気代を抑えられているため、今ある太陽光パネルは使い続けるメリットがあるとお伝えしました。\n13年お使いのパワコンは交換の目安を迎えていたため、蓄電池の設置と同時に新しいハイブリッド型へ交換するプランをご提案。お二人暮らしの電気の使い方や毎月の電気代を踏まえ、蓄電池は5.5kWhを選びました。',
    outcome:
      '晴れの日が多い月は、電気代がほぼ基本料金だけで済むようになったそうです。\n売電単価が下がった当初は、売電収入の減少が気になっていましたが、今では、昼間に余った電気を蓄電池にためて夜に使うことで、電気料金が上がるなか、買う電気を減らせるメリットを実感しているとお話しいただきました。',
  },
  {
    slug: 'toon-solar',
    number: '03',
    title: '将来の電気代を考えて、太陽光パネルを設置してよかったです！',
    image: {
      src: '/images/lp/solar-battery/tiled-roof-solar.webp',
      alt: '住宅の瓦屋根に設置された太陽光パネル',
    },
    overview: {
      customer: 'M様',
      age: '40代',
      family: '4人家族',
      area: '愛媛県東温市',
      solar: '太陽光発電システム 5.5kW',
      battery: null,
    },
    challenge:
      '太陽光発電に関心はあるものの、設置費用に見合う効果があるか気になっていたお客さま。これからの電気代がどのくらい変わるかを知ったうえで、導入を判断したいとお考えでした。',
    proposal:
      'お客さまにとって停電対策の優先度は低く、導入費用に見合う電気代の削減を重視されていました。そこで、ご家庭の電気の使用状況をもとに、設備費用を抑えられる5.5kWの太陽光パネル単体のプランをご提案しました。',
    outcome:
      '設備費のコストを抑えて導入でき、設置後は毎月の電気代の負担も軽くなったそうです。かけた費用を上回る経済効果を実感し、将来の電気代に備えて太陽光パネルを設置してよかったとお話しいただきました。',
  },
]

export const isWorksSample = process.env.NODE_ENV === 'development'
export const data: readonly Work[] = isWorksSample ? __dataSample : []
export const isWorksPublished = data.length > 0

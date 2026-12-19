import type { ReactNode } from 'react'

import { _Analytics } from './_Client/_Analytics'
import { _Footer } from './_Footer'
import { _Header } from './_Header'

const Layout = (props: { children: ReactNode; modal: ReactNode }) => {
  return (
    <>
      <_Header />
      <main>{props.children}</main>
      <_Footer />
      {props.modal}
      <_Analytics />
    </>
  )
}

export default Layout

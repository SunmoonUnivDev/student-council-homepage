/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { Noto_Sans_KR } from 'next/font/google'
import React from 'react'

import { importMap } from './admin/importMap.js'
import './theme.css'
import './custom.css'

// 어느 컴퓨터에서 열어도 홈페이지와 같은 글꼴로 보이게 한다 (Payload가 만든 파일에 더한 부분)
const noto = Noto_Sans_KR({ variable: '--font-noto', preload: false })

type Args = {
  children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

const Layout = ({ children }: Args) => (
  <RootLayout htmlProps={{ className: noto.variable }} config={config} importMap={importMap} serverFunction={serverFunction}>
    {children}
  </RootLayout>
)

export default Layout

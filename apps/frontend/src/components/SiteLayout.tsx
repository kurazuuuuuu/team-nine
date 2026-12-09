import { Outlet } from 'react-router'
import { MainNav } from './MainNav'
import { Page } from './Page'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function SiteLayout() {
  return (
    <Page>
      <SiteHeader>
        <MainNav />
      </SiteHeader>
      <Outlet />
      <SiteFooter />
    </Page>
  )
}

import { Outlet } from 'react-router'
import { MainNav } from './MainNav'
import { Page } from './Page'
import { SiteHeader } from './SiteHeader'

export function SiteLayout() {
  return (
    <Page>
      <SiteHeader>
        <MainNav />
      </SiteHeader>
      <Outlet />
    </Page>
  )
}

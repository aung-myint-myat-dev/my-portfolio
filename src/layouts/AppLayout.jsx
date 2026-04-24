import { useState } from 'react'
import Header from '../components/app/Header'
import { Outlet, ScrollRestoration } from 'react-router'
import { ThemeProvider } from '../context/ThemeContext'
import Drawer from '../components/app/Drawer'
import { DrawerProvider } from '../context/DrawerContext'
import Footer from '../components/app/Footer'
import { Helmet } from 'react-helmet-async'

function AppLayout({ title }) {
    return (
        <ThemeProvider>
            <DrawerProvider>
                <div className='min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 font-nunito global-transition overflow-hidden'>
                    <Header />
                    <Drawer />
                    <main>
                        <Outlet />
                        <ScrollRestoration/>
                    </main>
                    <Footer/>
                </div>
            </DrawerProvider>
        </ThemeProvider>
    )
}

export default AppLayout

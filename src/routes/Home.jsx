import '@rescui/typography/lib/font-jb-sans-auto.css'
import { ThemeProvider } from '@rescui/ui-contexts'
import {HeaderSection} from "./header-section";
import {LatestFromKotlinSection} from "./latest-from-kotlin-section/index.jsx";
import {StartSection} from "./start-section/index.jsx";
import {UsageSection} from "./usage-section/index.jsx";
import {WhyKotlinSection} from "./why-kotlin-section/index.jsx";


function Home() {
    return (
        <ThemeProvider theme="dark">
            <div className="overview-page">
                <HeaderSection />
                <LatestFromKotlinSection/>
                <StartSection/>
                <UsageSection/>
                <WhyKotlinSection/>
            </div>
        </ThemeProvider>
    )
}

export default Home
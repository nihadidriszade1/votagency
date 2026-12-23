import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingContact from '../components/ui/FloatingContact'
import AuroraBackground from '../components/ui/AuroraBackground'
import WhaleBackground from '../components/ui/WhaleBackground'
import SpiderWeb from '../components/ui/SpiderWeb'

// Köhnə dizaynın menyusu və fonu: indi yalnız 404 səhifəsində görünür, ona görə ayrıca yüklənir
export function KohneUst() {
  return <><AuroraBackground /><SpiderWeb /><WhaleBackground /><div id="scroll-progress-bar" aria-hidden="true" /><Navbar /></>
}
export function KohneAlt() {
  return <><Footer /><FloatingContact /></>
}

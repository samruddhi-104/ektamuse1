import {useState} from 'react'
import {motion,AnimatePresence,useScroll,useMotionValueEvent} from 'framer-motion'
import {Menu,X} from 'lucide-react'
import {Button} from './ui'
const links=['Home','About','Explore','Gallery','Contact']
export default function Nav(){
 const [open,setOpen]=useState(false),[solid,setSolid]=useState(false)
 const {scrollY}=useScroll();useMotionValueEvent(scrollY,'change',v=>setSolid(v>30))
 return <header className="fixed inset-x-3 top-[calc(0.75rem+env(safe-area-inset-top))] z-50 max-h-[92svh] overflow-y-auto">
  <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${solid||open?'bg-ivory/75 shadow-lg shadow-ink/5 backdrop-blur-xl':''}`}>
   <a href="#home" className="font-logo text-2xl leading-none sm:text-3xl">Ekta Muse Studio</a>
   <div className="hidden items-center gap-7 text-sm lg:flex">{links.map(l=><a key={l} className="link" href={'#'+l.toLowerCase()}>{l}</a>)}<Button href="#contact">Let’s Connect ↗</Button></div>
   <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </nav>
  <AnimatePresence>{open&&<motion.div initial={{opacity:0,y:-12,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-12}} className="mt-2 rounded-3xl bg-blush p-6 shadow-xl lg:hidden">
   {links.map((l,i)=><motion.a key={l} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*.06}} onClick={()=>setOpen(false)} href={'#'+l.toLowerCase()} className="block py-2 font-serif text-4xl">{l}</motion.a>)}
   <a href="#contact" onClick={()=>setOpen(false)} className="mt-4 block rounded-full bg-ink py-3 text-center text-ivory">Let’s Connect ↗</a>
  </motion.div>}</AnimatePresence>
 </header>}

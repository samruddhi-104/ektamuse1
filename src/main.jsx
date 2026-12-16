import {createRoot} from 'react-dom/client'
import {useRef} from 'react'
import {MotionConfig,motion,useScroll,useTransform} from 'framer-motion'
import {ArrowUpRight,ArrowDown,AtSign,Mail} from 'lucide-react'
import {Art,Reveal,Parallax,Button} from './ui'
import Nav from './Nav'
import {offerings,gallery,EMAIL,INSTAGRAM,p2,p3,p6} from './content'
import hero from './photos/hero.jpg'
import './index.css'
const wrap='mx-auto max-w-6xl px-5 sm:px-8', h2='text-5xl sm:text-7xl'
const float={animate:{y:[0,-10,0]},transition:{duration:6,repeat:Infinity,ease:'easeInOut'}}

function Hero(){return <section id="home" className="relative flex min-h-svh flex-col justify-center overflow-hidden side:pt-4">
 <motion.img src={hero} alt="Press-on set in pink shimmer with gilded roses" initial={{scale:1.08,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.6,ease:'easeOut'}}
  className="relative order-last mx-auto mb-14 h-auto w-full max-w-[480px] mix-blend-multiply [mask-image:radial-gradient(ellipse_farthest-side,black_75%,transparent)] side:absolute side:inset-y-0 side:right-[2%] side:my-auto side:mb-auto side:w-[50%] side:max-w-[640px]"/>
 <div className={wrap+' relative z-10 w-full pt-28 side:pt-20'}>
  <h1 className="text-[clamp(2.8rem,min(13vw,13svh),6.8rem)] tracking-tight">{['Little art,','at your','fingertips.'].map((t,i)=><span key={t} className="block overflow-hidden pb-2"><motion.span className={'block '+(i==1?'italic text-[#8d605f]':'')} initial={{y:'110%'}} animate={{y:0}} transition={{delay:.15*i,duration:1,ease:[.2,.7,.2,1]}}>{t}</motion.span></span>)}</h1>
  <p className="mt-5 max-w-sm side:max-w-[min(24rem,44%)] text-base sm:text-lg leading-relaxed">A nail studio for pearls, petals, chrome and shimmer. Now shipping worldwide.</p>
  <div className="mt-7 flex flex-wrap gap-3 side:max-w-[48%]"><Button href="#explore">Explore the Studio</Button><Button ghost href="#contact">Get in Touch</Button></div>
 </div>
 <a href="#about" aria-label="Scroll to About" className="absolute bottom-4 left-1/2"><motion.span className="block" animate={{y:[0,8,0]}} transition={{duration:1.8,repeat:Infinity}}><ArrowDown strokeWidth={1}/></motion.span></a>
</section>}

const About=()=><section id="about" className={wrap+' grid items-center gap-14 py-28 md:grid-cols-2'}>
 <Reveal><div className="relative mx-auto aspect-[4/5] w-full max-w-md">
  <Parallax by={25} className="absolute right-0 top-0 h-[82%] w-[74%]"><Art img={p3} alt="Hands wearing sheer pink nails with flowers and pearls" className="rounded-t-[9rem] rounded-b-3xl"/></Parallax>
  <Parallax by={-30} className="absolute bottom-[6%] left-0 h-[46%] w-[52%] -rotate-6 rounded-2xl bg-white p-3 pb-9 shadow-2xl shadow-ink/15"><Art img={p6} alt="Press-on set with gold-edged zebra tips"/><span className="absolute bottom-1 left-4 font-hand text-xl">golden tips</span></Parallax>
  <motion.span {...float} className="absolute bottom-[4%] right-0 font-serif text-2xl italic">the muse edit</motion.span>
 </div></Reveal>
 <Reveal delay={.15} className="relative md:pl-8">
  <motion.span aria-hidden animate={{rotate:360}} transition={{duration:30,repeat:Infinity,ease:'linear'}} className="absolute -top-12 right-4 text-6xl text-rose">✺</motion.span>
  <h2 className={h2}>A little world <em>of creativity.</em></h2>
  <p className="mt-8 max-w-md leading-loose">Ekta Muse Studio is a nail studio where small details get all the attention: a pearl, a gold line, a tiny flower. Find your set, and wear a little art wherever you are.</p>
  <p className="mt-6 -rotate-2 font-hand text-3xl text-[#a97574]">for lovely days with your nails</p>
 </Reveal></section>

const Explore=()=><section id="explore" className={wrap+' py-20'}>
 <Reveal><h2 className={h2}>Explore <em>the studio</em></h2></Reveal>
 <div className="mt-14 grid gap-8 md:grid-cols-12">{offerings.map((o,i)=><Reveal key={o.title} delay={i*.1} className={['md:col-span-7','md:col-span-5 md:mt-28','md:col-span-8 md:col-start-3'][i]}>
  <motion.a href="#contact" whileHover={{y:-8}} className="group block">
   <div className={'relative overflow-hidden rounded-[2rem] '+['aspect-square','aspect-[3/4]','aspect-[4/3]'][i]}><Art {...o} alt={o.title} className="transition duration-700 group-hover:scale-105"/>
    <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-ivory/90 p-4 text-sm transition duration-500 mouse:translate-y-24 mouse:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">{o.more}</span></div>
   <div className="mt-4 flex justify-between gap-4"><div><h3 className="text-3xl">{o.title}</h3><p className="mt-2 text-sm">{o.text}</p></div><ArrowUpRight strokeWidth={1.2} className="shrink-0 transition group-hover:rotate-45"/></div>
  </motion.a></Reveal>)}</div></section>

const Gallery=()=><section id="gallery" className={wrap+' py-24'}>
 <Reveal><h2 className={h2+' text-center'}>Pinned <em>with love</em></h2></Reveal>
 <div className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3">{gallery.map((g,i)=><Reveal key={g.caption} delay={(i%3)*.1} className="mb-3 break-inside-avoid sm:mb-5">
  <figure tabIndex={0} className="group relative overflow-hidden rounded-2xl" ><Art {...g} alt={g.caption} className="!h-auto transition duration-700 group-hover:scale-110"/>
  <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 to-transparent p-4 font-serif text-xl italic text-ivory transition mouse:opacity-0 group-hover:opacity-100 group-focus:opacity-100">{g.caption}</figcaption></figure></Reveal>)}</div></section>

function Statement(){const ref=useRef(null)
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']})
 const a=useTransform(scrollYProgress,[0,1],['-8%','6%']),b=useTransform(scrollYProgress,[0,1],['8%','-6%'])
 return <section ref={ref} className="overflow-hidden rounded-[3rem] bg-blush py-32 text-center"><h2 className="text-[clamp(3rem,10vw,9rem)]"><motion.span style={{x:a}} className="block">Made with intention.</motion.span><motion.span style={{x:b}} className="block italic text-[#8d605f]">Created to inspire.</motion.span></h2></section>}

const Contact=()=><section id="contact" className={wrap+' py-32 text-center'}><Reveal>
 <h2 className={h2+' mx-auto max-w-3xl'}>Have something <em>beautiful</em> in mind?</h2>
 <p className="mx-auto mt-7 max-w-md">Found a set you love? Send us a message to order. We ship worldwide.</p>
 <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Button href={INSTAGRAM} className="gap-2"><AtSign size={16}/>Message on Instagram</Button><Button ghost href={`mailto:${EMAIL}?subject=Hello Ekta Muse Studio`} className="gap-2"><Mail size={16}/>Email the studio</Button></div>
 <p className="mt-4 text-sm">{EMAIL}</p></Reveal></section>

createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><Nav/><main><Hero/><About/><Explore/><Gallery/><Statement/><Contact/></main>
 <footer className={wrap+' flex flex-col items-center justify-between gap-3 border-t border-taupe/40 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-sm sm:flex-row'}><span className="font-logo text-4xl">Ekta Muse Studio</span><span className="flex gap-6"><a className="link" href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a><a className="link" href={'mailto:'+EMAIL}>Email</a><a className="link" href="#home">Back to top</a></span></footer></MotionConfig>)

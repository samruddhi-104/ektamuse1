import {useRef} from 'react'
import {motion,useMotionValue,useSpring,useScroll,useTransform,useReducedMotion} from 'framer-motion'
export const Art=({img,alt,className=''})=><img src={img} alt={alt} decoding="async" className={'h-full w-full object-cover '+className}/>
export const Reveal=({children,delay=0,className})=><motion.div className={className} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.9,delay,ease:[.2,.7,.2,1]}}>{children}</motion.div>
export function Parallax({children,className,by=40}){
 const ref=useRef(null),still=useReducedMotion()
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']})
 const y=useTransform(scrollYProgress,[0,1],still?[0,0]:[by,-by])
 return <motion.div ref={ref} style={{y}} className={className}>{children}</motion.div>}
export function Button({href,children,ghost,className=''}){
 const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0))
 const move=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.2);y.set((e.clientY-r.top-r.height/2)*.3)}
 const ext=href.startsWith('http')
 return <motion.a href={href} target={ext?'_blank':undefined} rel="noreferrer" style={{x,y}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} whileTap={{scale:.96}}
  className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-normal transition-colors ${ghost?'border border-ink/30 hover:bg-blush':'bg-ink text-ivory hover:bg-[#4a3d37]'} ${className}`}>{children}</motion.a>}

import p1 from './photos/1.jpg'
import p2 from './photos/2.jpg'
import p3 from './photos/3.jpg'
import p4 from './photos/4.jpg'
import p5 from './photos/5.jpg'
import p6 from './photos/6.jpg'
import p7 from './photos/7.jpg'
import p8 from './photos/8.jpg'
import p10 from './photos/10.jpg'
import p11 from './photos/11.jpg'
import p12 from './photos/12.jpg'
export {p2,p3,p6,p12}
export const EMAIL = 'hello@yourdomain.com' // replace
export const INSTAGRAM = 'https://www.instagram.com/ekta.muse.studio/'
export const offerings = [
 {title:'Press-on nail sets',text:'Boxed sets with florals, pearls and gold detail.',more:'We ship worldwide. Message us to order.',img:p5},
 {title:'Nail art, on hand',text:'Glossy, deep and shimmering finishes.',more:'Ask us about this look.',img:p2},
 {title:'Festive designs',text:'Emerald shimmer, holly and candy stripes.',more:'Tell us your occasion.',img:p4}]
export const gallery = [['Golden bows',p1],['Midnight shimmer',p2],['Crimson petals',p7],['Lilac and silver',p8],['Rose chrome',p10],['Silver frost',p11],['Gilded roses',p12],['Gold-edged tips',p6]]
 .map(([caption,img])=>({caption,img}))

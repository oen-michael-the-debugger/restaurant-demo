import {motion} from "framer-motion";
import {FaWhatsapp} from "react-icons/fa";
import {whatsappLink} from "../utils/whatsapp";


export default function Hero(){

return(

<section
className="
min-h-screen
bg-cover bg-center
flex items-center
relative
"
style={{
backgroundImage:
"url(https://images.unsplash.com/photo-1515003197210-e0cd71810b5f)"
}}
>


<div className="
absolute inset-0 bg-black/60
"/>


<motion.div

initial={{opacity:0,y:50}}

animate={{opacity:1,y:0}}

transition={{duration:1}}

className="
relative z-10
px-6 max-w-4xl text-white
">


<p className="
text-orange-400 uppercase tracking-widest
">

Authentic Nigerian Taste

</p>


<h1 className="
text-5xl md:text-7xl
font-bold mt-5
">

Fresh meals.
<br/>
Fast delivery.
<br/>
Great taste.

</h1>


<p className="
mt-6 text-lg text-gray-200
">

Premium Nigerian meals prepared fresh every day.

</p>


<a

href={whatsappLink}

className="
mt-8 inline-flex
items-center gap-3
bg-green-500
px-8 py-4 rounded-full
font-bold
"

>

<FaWhatsapp/>

Order On WhatsApp

</a>


</motion.div>


</section>

)

}
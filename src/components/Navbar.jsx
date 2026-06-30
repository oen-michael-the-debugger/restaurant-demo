import {useState} from "react";
import {
FaBars,
FaTimes,
FaWhatsapp
} from "react-icons/fa";

import {whatsappLink}
from "../utils/whatsapp";


export default function Navbar(){

const [open,setOpen]=useState(false);


return(

<nav className="
fixed top-0 w-full z-50
bg-black/30 backdrop-blur-lg
text-white
">


<div className="
max-w-7xl mx-auto
px-6 py-5
flex justify-between items-center
">


<h1 className="text-2xl font-bold">
Lagos Grill House
</h1>


<div className="hidden md:flex gap-8 items-center">


<a href="#menu">
Menu
</a>


<a href="#about">
About
</a>


<a href="#location">
Location
</a>



<a
href={whatsappLink}
className="
bg-green-500
px-5 py-3 rounded-full
flex gap-2 items-center
"
>

<FaWhatsapp/>

Order

</a>


</div>



<button
onClick={()=>setOpen(!open)}
className="md:hidden"
>

{
open?
<FaTimes size={25}/>
:
<FaBars size={25}/>
}

</button>


</div>



{
open &&

<div className="
md:hidden bg-black p-6 space-y-5
">

<a href="#menu" className="block">
Menu
</a>

<a href="#about" className="block">
About
</a>

<a href="#location">
Location
</a>

</div>

}


</nav>

)

}
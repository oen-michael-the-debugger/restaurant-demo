import {
FaInstagram,
FaFacebook,
FaWhatsapp
} from "react-icons/fa";


export default function Footer(){


return(

<footer className="
bg-black text-white
py-12 px-6
">


<div className="
max-w-7xl mx-auto
grid md:grid-cols-3 gap-8
">


<div>

<h2 className="text-3xl font-bold">
Lagos Grill House
</h2>

<p className="text-gray-400 mt-3">
Fresh meals. Great taste.
</p>

</div>


<div>

<h3 className="font-bold text-xl">
Links
</h3>

<p>Menu</p>
<p>About</p>
<p>Location</p>

</div>


<div>

<h3 className="font-bold text-xl">
Social
</h3>

<div className="flex gap-5 text-2xl mt-4">

<FaInstagram/>
<FaFacebook/>
<FaWhatsapp/>

</div>

</div>


</div>


<p className="
text-center text-gray-400 mt-10
">

© 2026 Lagos Grill House

</p>


</footer>

)

}
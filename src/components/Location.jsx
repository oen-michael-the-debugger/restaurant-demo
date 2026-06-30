import {
FaMapMarkerAlt,
FaWhatsapp
} from "react-icons/fa";

import {whatsappLink}
from "../utils/whatsapp";


export default function Location(){


return(

<section
id="location"
className="py-20 px-6"
>


<div className="
max-w-7xl mx-auto
grid md:grid-cols-2 gap-10
">


<iframe

title="map"

src="https://maps.google.com/maps?q=Lagos&t=&z=13&ie=UTF8&iwloc=&output=embed"

className="
w-full h-[400px]
rounded-3xl
"

/>



<div>


<p className="text-orange-500">
Visit Us
</p>


<h2 className="text-5xl font-bold my-5">
Find Lagos Grill House
</h2>


<div className="flex gap-3">

<FaMapMarkerAlt className="text-orange-500"/>

<p>
Lagos Nigeria
</p>

</div>



<a
href={whatsappLink}
className="
mt-8 inline-flex
bg-green-500 text-white
px-7 py-4 rounded-full gap-3
"
>

<FaWhatsapp/>

Chat With Us

</a>


</div>


</div>


</section>

)

}
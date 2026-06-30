import {FaWhatsapp} from "react-icons/fa";
import {whatsappLink} from "../utils/whatsapp";


export default function FloatingWhatsapp(){

return(

<a

href={whatsappLink}

className="
fixed
bottom-6
right-6
bg-green-500
text-white
w-16 h-16
rounded-full
flex items-center justify-center
shadow-xl
hover:scale-110
transition
z-50
"

>

<FaWhatsapp size={35}/>

</a>

)

}
import {useState} from "react";
import {FaShoppingBag} from "react-icons/fa";
import {whatsappLink} from "../utils/whatsapp";


const items=[

{
name:"Jollof Rice",
category:"Meals",
price:"₦4500",
image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b"
},

{
name:"Chicken",
category:"Meals",
price:"₦5500",
image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435"
},

{
name:"Drinks",
category:"Drinks",
price:"₦2000",
image:"https://images.unsplash.com/photo-1544145945-f90425340c7e"
}

];


export default function Menu(){


const [cat,setCat]=useState("Meals");


return(

<section id="menu" className="py-20 px-6 bg-orange-50">


<h2 className="text-5xl font-bold text-center mb-10">
Our Menu
</h2>


<div className="
flex justify-center gap-4 mb-10
">

{
["Meals","Drinks"].map(x=>(

<button

onClick={()=>setCat(x)}

className="
bg-orange-500 text-white
px-6 py-3 rounded-full
"

>

{x}

</button>

))

}

</div>



<div className="
grid md:grid-cols-3 gap-8
">

{
items.filter(i=>i.category===cat)
.map(item=>(

<div className="
bg-white rounded-3xl overflow-hidden shadow-xl
">

<img
src={item.image}
loading="lazy"
className="h-64 w-full object-cover"
/>


<div className="p-6">

<h3 className="text-2xl font-bold">
{item.name}
</h3>


<p className="text-orange-500">
{item.price}
</p>


<a
href={whatsappLink}
className="
mt-4 flex justify-center
bg-green-500 text-white
py-3 rounded-full
gap-3
">

<FaShoppingBag/>

Order

</a>


</div>


</div>

))

}


</div>


</section>

)

}
import {
FaFire,
FaLeaf,
FaHeart
} from "react-icons/fa";


const reasons=[

{
icon:<FaFire/>,
title:"Fresh Meals",
text:"Prepared fresh every day."
},

{
icon:<FaLeaf/>,
title:"Quality Ingredients",
text:"Only premium ingredients."
},

{
icon:<FaHeart/>,
title:"Made With Love",
text:"Every dish is special."
}

];


export default function About(){


return(

<section
id="about"
className="
py-20 px-6 bg-white
">


<div className="
max-w-7xl mx-auto
grid md:grid-cols-2 gap-12 items-center
">


<img

src="https://images.unsplash.com/photo-1552566626-52f8b828add9"

loading="lazy"

className="
rounded-[40px]
shadow-xl
h-[500px]
w-full object-cover
"

/>


<div>


<p className="text-orange-500 uppercase">
About Us
</p>


<h2 className="
text-5xl font-bold my-5
">

Serving Lagos
with unforgettable taste

</h2>


<p className="
text-gray-600 mb-8
">

Lagos Grill House brings authentic Nigerian
flavours with fast delivery and amazing service.

</p>



<div className="space-y-5">

{
reasons.map(item=>(

<div className="flex gap-4">


<div className="text-orange-500 text-xl">
{item.icon}
</div>


<div>

<h3 className="font-bold">
{item.title}
</h3>

<p className="text-gray-500">
{item.text}
</p>

</div>


</div>

))

}

</div>


</div>


</div>


</section>

)

}
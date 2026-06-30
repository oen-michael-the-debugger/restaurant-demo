import {
FaStar,
FaQuoteLeft
} from "react-icons/fa";


const reviews=[

{
name:"Amaka",
text:"Amazing food and fast delivery.",
img:"https://i.pravatar.cc/150?img=47"
},

{
name:"David",
text:"The chicken is one of the best I have tasted.",
img:"https://i.pravatar.cc/150?img=12"
},

{
name:"Chidinma",
text:"Great restaurant experience.",
img:"https://i.pravatar.cc/150?img=32"
}

];


export default function Reviews(){


return(

<section className="
py-20 px-6 bg-orange-50
">


<h2 className="
text-5xl font-bold text-center mb-12
">

Customer Reviews

</h2>


<div className="
max-w-7xl mx-auto
grid md:grid-cols-3 gap-8
">


{
reviews.map(review=>(


<div className="
bg-white p-8 rounded-3xl shadow-lg
">


<FaQuoteLeft className="
text-orange-400 text-3xl mb-5
"/>


<p className="text-gray-600 mb-6">
{review.text}
</p>



<div className="flex gap-4 items-center">


<img

src={review.img}

className="
w-14 h-14 rounded-full
"

/>


<div>

<h3 className="font-bold">
{review.name}
</h3>


<div className="flex text-yellow-400">

{
[1,2,3,4,5].map(i=>(

<FaStar key={i}/>

))

}

</div>


</div>


</div>


</div>


))

}


</div>


</section>

)

}
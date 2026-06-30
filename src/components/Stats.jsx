import {
FaUsers,
FaUtensils,
FaClock,
FaStar
} from "react-icons/fa";


const stats=[

{
number:"50K+",
text:"Happy Customers",
icon:<FaUsers/>
},

{
number:"100+",
text:"Meals Daily",
icon:<FaUtensils/>
},

{
number:"10+",
text:"Years Experience",
icon:<FaClock/>
},

{
number:"5★",
text:"Rating",
icon:<FaStar/>
}

];


export default function Stats(){


return(

<section className="
py-16 px-6
bg-black text-white
">


<div className="
max-w-7xl mx-auto
grid grid-cols-2 md:grid-cols-4 gap-6
">


{
stats.map(stat=>(


<div
key={stat.text}
className="
bg-white/10
rounded-3xl
p-6
text-center
hover:-translate-y-2
transition
"
>


<div className="
text-orange-400
text-3xl
flex justify-center mb-4
">

{stat.icon}

</div>


<h3 className="
text-4xl font-bold
">

{stat.number}

</h3>


<p className="text-gray-300">
{stat.text}
</p>


</div>


))

}


</div>


</section>

)

}
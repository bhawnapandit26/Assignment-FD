import { useParams } from "react-router-dom";
import data from "../data/data.json";
import { Link } from "react-router-dom";

const Details = () => {

     const { id } = useParams();
     console.log(id.split("-").join(" "));

     const item = data.find((i) => i.itemname === id.split("-").join(" "));
     console.log("item is");
     console.log(item)
    return (
        <div className="mt-10 text-white min-h-screen flex flex-col md:flex-row">
            <div className="md:w-1/2 w-full p-11">
                <img src={item.image}/>
            </div>
            <div className="md:w-1/2 w-full p-11">
                <div className="text-2xl font-bold">{item.itemname}</div>
                <div className="text-md mt-2 mb-3">Category : {item.category}</div>
                {
                    item.itemprops.map((i)=> {
                        return(
                            <div className="flex w-full border border-gray-700 my-1.5 p-2.5">
                                <div className="text-sm">{i.label} :</div>
                                <div className="text-sm ml-2">{i.value}</div>
                            </div>
                        )
                    })
                }
                <div className="mt-6">
                    <Link to={'/'} className="bg-red-900 px-2.5 py-1.5 rounded-lg">Back Home</Link>
                </div>
            </div>
        </div>
    )
}

export default Details;
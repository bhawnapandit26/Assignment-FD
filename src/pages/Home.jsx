import data from "../data/data.json";
import CategoryCard from "../component/CategoryCard"

const Home = () => {

    const categoryGroups = data.reduce((acc, item)=>{
        if(!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {})

    console.log(categoryGroups)

    return(
        <div className="min-h-screen py-9">
            {
                Object.keys(categoryGroups).map((item)=> <div key={item} className="py-10 px-5 border-b-3 border-dashed border-gray-800"> <div className="font-bold text-white text-xl mb-3">{item}</div> <CategoryCard value={categoryGroups[item]}/></div>)
            }
        </div>
    )
}

export default Home;
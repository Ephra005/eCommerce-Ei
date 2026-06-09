import { Link } from "react-router-dom";
import {image} from "../components/Img";
import ProductCard from "../components/ProductCard";
export default function Boutique (){
const count = image.length
const elements = [] 
    for (let i = 0; i < count; i++) {
        elements.push(
            <ProductCard c={i} image={image[i]}/>   
        )
    }
    return (
        <>
            <div className="bg-slate-50">
                <div className=" text-slate-600 text-center ">
                    <h1 className="text-1xl sm:text-2xl font-bold pt-10">Bienvenu dans notre boutique</h1>
                    <h3 className="mt-1 sm:tracking-wider ">Découvrez des produits étonnants à un prix imbattables</h3>
                </div>
                <div className="ml-[3%] mt-16 mr-16 text-slate-600 font-semibold">
                    <p className="text-lg pb-3 ">Nos produits</p>
                    <div className="sm:border-b-2 sm:w-[50%] mb-6"></div>
                    <div className="flex flex-wrap gap-9 justify-center">                  
                        {elements}
                    </div>
                </div>
            </div>
        </>
    )
}
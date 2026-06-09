import { Link } from "react-router-dom";
export default function ProductCard ({c, image }) {
    return <>
        <div className="w-fit" key={c}>
            <img src={`/img/${image}`} alt="watch" alt="Produit Phare" className="z-10 relative rounded-3xl w-80  shadow-2xl object-cover  h-[350px]"/>
            <div className="relative rounded w-[100%] -mt-6 pt-7 pl-4 pr-4 h-[145px] bg-slate-100 mb-8 z-0">
                <h1 className="text-black text-base mb-2">something we're selling</h1>
                <div className="text-yellow-600 text-xl mb-1">$ {c+1}00.00</div>
                <div className="flex justify-between">
                    <Link className="text-sm font-medium text-white bg-[#7b512f] hover:bg-yellow-900 px-4 py-2 rounded-lg shadow-sm hover:shadow transition duration-200  ">Plus de détails</Link>
                    <Link className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg shadow-sm hover:shadow transition duration-200 ">Ajouter au panier</Link>
                </div>
            </div>
        </div>
    </>
}
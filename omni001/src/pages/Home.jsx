import { Link } from "react-router-dom";
export default function Home () {
  return (
    <>
      <main className="bg-slate-50 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-indigo-100 rounded-3xl transform rotate-3 scale-95 opacity-60"></div>
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" 
              alt="Produit Phare" 
              className="relative rounded-3xl shadow-xl object-cover w-full max-w-md h-[450px]"/>
          </div>
          
          <div className="space-y-6 text-center md:text-left">
            <span className="inline-block text-sm font-semibold tracking-wider text-yellow-600 uppercase">
              Nouvelle Collection 2026
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-600 tracking-tight leading-tight">
              Le style ne prend pas de vacances.
            </h1>
            <p className="text-lg text-slate-600 max-w-md mx-auto md:mx-0">
              Découvrez nos pièces exclusives conçues pour allier confort, durabilité et design moderne. Livraison gratuite cette semaine.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-2">
              <Link to={"/boutique"} className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-100 transition duration-200">
                Découvrir la boutique
              </Link>
              <button className="border border-slate-300 hover:border-slate-900 text-slate-700 hover:text-slate-900 font-medium px-8 py-3.5 rounded-xl transition duration-200">
                En savoir plus
              </button>
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <span className="text-sm font-semibold text-yellow-600 uppercase tracking-wide">
              Solutions professionnelles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-600">
              Le design au service de la performance.
            </h2>
            <p className="text-lg text-slate-600 max-w-md mx-auto md:mx-0">
              Découvrez des produits haut de gamme conçus pour répondre aux attentes des professionnels : robustesse, précision et élégance réunies.
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-indigo-100 rounded-3xl transform rotate-3 scale-95 opacity-60"></div>
            <img 
              src="/img/watch.jpg" alt="watch"
              className="relative rounded-3xl shadow-xl object-cover w-full max-w-md h-[450px]"
            />
          </div>
        </div>
      </main>
    </>
  )
}
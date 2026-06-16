import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { space } from "postcss/lib/list"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Auth() {
    const { signUp, user, logOut, logIn} = useContext(AuthContext)
    const navigate = useNavigate()
    const [mode, setMode] = useState("login")
    const [error, setError] = useState(null)
    const {register,handleSubmit,formState : {errors}} = useForm()
    

    const onSubmit = (data) => {
        setError(null)
        let resultat;
        if(mode === "signup"){
            resultat = signUp(data.email, data.password)
        }else{
            resultat = logIn(data.email, data.password)
        }
        
       if(resultat.success){
          navigate('/')
       }else{
          setError(resultat.error)
       }
    }
  return (

    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-[32px] border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8">
        <div className="text-center mb-8">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
            {mode === "signup" ? 'Se connecter' : "S'inscrire"}
          </span>
          {user && <p>User logged in : {user.email}</p>}
          <button onClick={()=>logOut()}>Logout</button>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Saisissez vos informations pour accéder à votre compte et suivre vos commandes.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {error && <p className="text-red-600">{error}</p>}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              placeholder="votre@email.com"
              className="mt-3 block w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition"
              {...register('email', {required: "Email is required"})}
            />
            {errors.email &&  <span className="text-red-700">{errors.email.message}</span>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Mot de passe
            </label>
            <input
            {...register('password', {required: "The password is required",
                minLength:{
                    value :7,
                    message : "Le mot de pass de faire au moins 7 caractères"
                }
            })}
              id="password"
              type="password"
              placeholder="••••••••••••"
              className="mt-3 block w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition"
            />
            {errors.password &&  <span className="text-red-700">{errors.password.message}</span>}

          </div>

          {mode !== "login" || <div className="flex items-center justify-between text-sm text-slate-500">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
              Se souvenir de moi
            </label>
            <button type="button" className="font-medium text-emerald-600 hover:text-emerald-700">
              Mot de passe oublié ?
            </button>
          </div>}

          <button
            type="submit" className="w-full rounded-3xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
            Envoyer
          </button>
        </form>

        {mode === "login" ? <p className="mt-6 text-center text-sm text-slate-500">
          <span>Pas encore de compte ?</span>
          <Link className="ml-1 font-medium text-emerald-600" onClick={() => setMode("signup")}>Créer un compte</Link>
        </p> :  <p className="mt-6 text-center text-sm text-slate-500">
          <span >Avez-vous déjà un compte ?</span>
          <Link className="ml-1 font-medium text-emerald-600" onClick={() => setMode("login")}>Se connecter</Link>
        </p>}
      </div>
    </div>
  )
}
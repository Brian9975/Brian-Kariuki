
import { useState } from "react"
import {X, Menu} from "lucide-react"
export default function Navbar() {
const [openNav, setOpenNav] = useState(false)
    
  return (
      <nav className={`bg-slate-950 z-50   ${openNav ? "border-0" : "border-b border-slate-500"} sticky top-0  p-5 text-slate-100`}>
    <div className="flex bg-slate-950 z-20   justify-between items-center">
    <div>
      <a href="#hero"  className="font-bold   text-lg tracking-wide"><span className="text-cyan-400">Brian</span> Kariuki</a>
    </div> 

   <div className="md:flex hidden text-slate-300 text-sm font-bold gap-4 md:gap-25">
    <a href="#hero" className="hover:text-cyan-400 transition-all">Home</a><a href="#about" className="hover:text-cyan-400 transition-all">About</a><a className="hover:text-cyan-400 transition-all" href="#testimonial">Testimonial</a><a className="hover:text-cyan-400 transition-all" href="#skills">Skills</a><a href="#projects" className="hover:text-cyan-400 transition-all">Projects</a><a className="hover:text-cyan-400 transition-all" href="#contact">Contact</a>
    
   </div>
    <button onClick={() => setOpenNav(!openNav)} className="md:hidden cursor-pointer">
      {openNav ? <X/> : <Menu/>}
    </button>
   </div>
   
   { 
         <div className={`md:hidden  z-10 border-b border-slate-500   transition-all duration-300 ${openNav ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-4"} absolute pl-5 top-full w-full left-0  bg-slate-950   flex flex-col gap-4 py-4`}>
          <a href="#hero" onClick={() => setOpenNav(false)} className="text-slate-300 transition-all hover:text-cyan-400 text-sm">Home</a>
          <a href="#about" onClick={() => setOpenNav(false)} className="text-slate-300 transition-all hover:text-cyan-400 text-sm">About</a>
          <a onClick={() => setOpenNav(false)} className="hover:text-cyan-400 text-slate-300 transition-all" href="#testimonial">Testimonial</a>
          <a href="#skills" onClick={() => setOpenNav(false)} className="text-slate-300 transition-all hover:text-cyan-400 text-sm">Skills</a>
          <a href="#projects" onClick={() => setOpenNav(false)} className="text-slate-300 transition-all hover:text-cyan-400 text-sm">Projects</a>
          <a href="#contact" onClick={() => setOpenNav(false)} className="text-slate-300 transition-all hover:text-cyan-400 text-sm">Contact</a>
        </div>
}
  </nav>
  )
}

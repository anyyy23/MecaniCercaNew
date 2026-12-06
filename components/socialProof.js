import Image from "next/image";

function SocialProof({name, description, imagen, llegadaEstimada ,cost, contacto1, contacto2}){
    return(
        <article className="flex w-full min-w-0 flex-col justify-between rounded-xl bg-[#fafaff] p-4 sm:p-5 text-black border border-gray-300 shadow-md">
    <div>
      <div className="flex items-center gap-3">
        <Image
          className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-lg object-cover"
          src={imagen}
          alt={name}
          width={120}
          height={100}
        />
        <h3 className="min-w-0 break-words text-lg sm:text-xl font-bold leading-snug">
          {name}
        </h3>
      </div>
            <p className="text-sm font-light mb-4 mt-4">
                {description}
            </p>
            
            <div className="text-sm text-light-50 justify-center items-center ">
                <span className="flex bg-gray-50 text-blue-900 p-1.5 rounded-lg border border-e-blue-600">
                      Tiempo de llegada estimado: {llegadaEstimada} 
                </span>
            </div>
            
        <p className="mt-3 mb-2 text-sm font-light text-gray-600">
        Diagnóstico en sitio: {cost}
      </p>
    </div>

    <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          className="flex flex-1 min-w-[110px] items-center justify-center gap-1.5 rounded-lg border border-blue-900 bg-gray-50 px-3 py-2 text-xs sm:text-sm font-semibold text-blue-950 hover:bg-blue-50 cursor-pointer"
        >
           <svg className="h-5 w-5 shrink-0 text-blue-950" viewBox="0 0 24 24">
                 <path fill="currentColor" d="M19.95 21q-3.125 0-6.175-1.362t-5.55-3.863t-3.862-5.55T3 4.05q0-.45.3-.75t.75-.3H8.1q.35 0 .625.238t.325.562l.65 3.5q.05.4-.025.675T9.4 8.45L6.975 10.9q.5.925 1.187 1.787t1.513 1.663q.775.775 1.625 1.438T13.1 17l2.35-2.35q.225-.225.588-.337t.712-.063l3.45.7q.35.1.575.363T21 15.9v4.05q0 .45-.3.75t-.75.3"/>
                  </svg> 
                    Llamar {contacto1}
        </button>

        <button
          type="button"
          className="flex flex-1 min-w-[110px] items-center justify-center gap-1.5 rounded-lg border border-green-900 bg-green-100 px-3 py-2 text-xs sm:text-sm font-semibold text-green-900 hover:bg-green-200 cursor-pointer"
        >
            <svg className="h-5 w-5 shrink-0 text-green-900" viewBox="0 0 24 24">
            
                         <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28"/>
                         </svg> 
                  WhatsApp  {contacto2}
                </button>
            </div>
        </article>
    )

}
export default function socialProof(){
    return(
        
        <section id="features" className="px-4 sm:px-8 py-4">
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
        Servicios
    </h2>
    <div className="mt-4 mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                <SocialProof name="Doña Tere & Hnos." description="Vulcanizadora express 24/7." imagen={"/img/mecanica3.jpg"} cost="$350" llegadaEstimada="15-20 min"   />
                <SocialProof name="Taller Jesús Morales" description="Mecánico a domicilio & baterías." imagen={"/img/mecanico3.jpg"} cost="$180-220" llegadaEstimada="12-15 min"/>
                <SocialProof name="Talachas San. Mateo" description="Refaccionaria & Asistencia Biker." imagen={"/img/mecanico2.jpg"} cost="$280" llegadaEstimada="8-10 min"/>
            </div>
        </section>
    );
}
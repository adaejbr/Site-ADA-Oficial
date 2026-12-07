import notebook from "../assets/images/notebook.svg"
import Botao from "../components/home/Button";

function DescricaoAda(){
    return(
        <section className="bg-[#F9F5F1] w-full h-220 flex items-center justify-center">
            <div className="w-5xl h-112 bg-primary rounded-xl flex items-center p-8 overflow-visible">
                <div className="flex-2 px-6 flex flex-col gap-8">
                    <p className="text-2xl font-medium">
                        Unindo prática acadêmica e inovação no mercado, a ADA capacita talentos em tecnologia e gestão para impulsionar o desenvolvimento socioeconômico de Medianeira.
                    </p>
                    <Botao cor="#1E1939" corTexto="#C39A0E" texto="Entre em Contato" className="self-start"/>
                    
                </div>

                <div className="flex-1 flex justify-center items-center float">
                    <img
                        src={notebook}
                        alt="Notebook Ada"
                        className="w-110 max-w-none object-contain translate-x-12 scale-125"
                    />
                </div>
            </div>
        </section>
    )
}

export default DescricaoAda;
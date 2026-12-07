import card from "../../assets/images/infocard.svg"
import Botao from "./Button";

interface CardProps {
    title?: string;
    text?: string;
    buttonText?: string;
    
}

function InfoCard ({title = "title",
                    text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, modi accusantium. Ea aut perspiciatis unde, consectetur eius officia voluptatem expedita adipisci accusamus blanditiis aspernatur, natus laudantium cum labore voluptatibus ex!",
                    buttonText = "button"} : CardProps) {
    return(
        <div className="relative w-fit">

            <img
                src={card}
                alt=""
                className="block w-full h-auto"
            />

            <div className="absolute top-8 left-8 z-10">
                <h2 className="text-[#D9D9D9] text-2xl font-medium">
                    {title}
                </h2>

                <p className="text-[#D9D9D9] text-sm mt-4 pr-4">
                    {text}
                </p>
            </div>

            <Botao cor="#1E1939" corTexto="#D9D9D9" texto={buttonText} className="absolute bottom-2 w-[180px]"/>

        </div>
    )
}

export default InfoCard;
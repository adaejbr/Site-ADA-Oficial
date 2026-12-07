import logo from "../assets/images/logo.png";

interface LogoAdaProps {
    variant?: 1 | 2;
}

function LogoAda({variant = 1} : LogoAdaProps) {

    if (variant === 1){
        return (
            <div className="flex items-center sm:gap-3 gap-2">
                <img src={logo} alt="Logo da ADA" className="h-10 sm:h-22 w-auto object-contain"/>
                <span className="text-xl sm:text-5xl font-zico text-primary">ADA</span>
            </div>
        )
    } else {
        return (
            <div className="flex flex-col items-center">
                <img src={logo} alt="Logo da ADA" className="h-10 sm:h-22 w-auto object-contain"/>
                <span className="text-xl sm:text-[32px] font-zico text-primary -translate-y-3" >ADA</span>
            </div>
        )
    }
}

export default LogoAda


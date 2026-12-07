import LogoAda from "../components/LogoAda";
import imgada1 from "../assets/images/adarestaurante1.jpeg"
import imgada2 from "../assets/images/adarestaurante2.jpeg"
import ImageCaroussel from "../components/ImageCaroussel";

function AboutSection () {

    return (
        <section className="w-full h-full py-12 px-6 bg-secondary">
            <div className="flex flex-col items-center justify-center">
                <LogoAda variant={2}/>
                <div className="flex flex-col items-center justify-center -translate-y-2 w-100 gap-2">
                    <h2 className="text-primary font-bold text-4xl font-highlight text-center"> Sobre a ADA EJ</h2>
                </div>
            </div>

<div className="px-6 lg:px-12 flex flex-col lg:flex-row gap-6 pt-6">
    <div className="w-full lg:w-1/2">
        <ImageCaroussel images={[imgada1, imgada2]} />
    </div>

    <div className="w-full lg:w-1/2 lg:text-md text-xl">
        <p className="text-default">
            A Ada é a empresa júnior do curso de Ciência da Computação da UTFPR - Câmpus Medianeira. Formada por estudantes da universidade, somos a primeira empresa júnior de computação do câmpus. Apesar de novos no mercado, temos um time preparado e com muita vontade de aprender e crescer.
            <br/><br/>
        </p>

        <p className="text-default">
            Na ADA, nossa missão é promover a conexão entre pessoas por meio da tecnologia e inovação. Oferecemos serviços de qualidade a preços acessíveis, aproximando empresas e estudantes da área de tecnologia.
        </p>
    </div>
</div>

        </section>
    )
}

export default AboutSection;
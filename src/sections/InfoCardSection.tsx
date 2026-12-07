import InfoCard from "../components/home/InfoCard"

function InfoCardSection(){
    return (
        <section className="bg-[#F9F5F1] w-full h-170 justify-center items-center flex gap-6">
            <InfoCard/>
            <InfoCard/>
            <InfoCard/>
        </section>
    )
}

export default InfoCardSection;
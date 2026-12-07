import useEmblaCarousel from 'embla-carousel-react'
import { FiArrowLeftCircle } from "react-icons/fi";
import { FiArrowRightCircle } from "react-icons/fi";

type ImageCarousselProps = {
    images: string[]
}

export function ImageCaroussel({ images }: ImageCarousselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: false }
    )

    const goToPrev = () => emblaApi?.scrollPrev()
    const goToNext = () => emblaApi?.scrollNext()

    return (
        <div className="embla">
            <div className="overflow-hidden drop-shadow-black/20 drop-shadow-lg rounded-2xl border border-default/15" ref={emblaRef}>
                <div className="flex">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="flex-[0_0_100%] min-w-0"
                        >
                            <img
                                src={image}
                                alt={`Imagem ${index + 1}`}
                                className="w-full h-full object-cover "
                            />
                        </div>
                    ))}
                </div>
            </div>
                <div className="flex justify-center items-center gap-2 pt-2">
                    <button onClick={goToPrev}>
                        <FiArrowLeftCircle className="text-primary text-2xl"/>
                    </button>

                    <button onClick={goToNext}>
                        <FiArrowRightCircle className="text-primary text-2xl"/>
                    </button>
                </div>
        </div>
    )
}

export default ImageCaroussel
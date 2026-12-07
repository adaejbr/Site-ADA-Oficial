interface BotaoProps {
    cor: string;
    corTexto: string;
    texto: string;
    className?: string;
}

function Botao({ cor, corTexto, texto, className }: BotaoProps) {
    return (
        <button
            style={{ backgroundColor: cor, color: corTexto }}
            className={`px-8 py-4 rounded-full font-medium text-lg hover:brightness-90 transition-colors ${className ?? ""}`}
        >
            {texto}
        </button>
    );
}

export default Botao;
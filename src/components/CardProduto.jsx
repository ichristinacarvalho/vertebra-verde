import { useState } from "react";
import { Card, Imagem, Tag, NomeCard, Descricao, Preco, Botao } from "./CardProduto.styles";

function CardProduto({ nome, descricao, tag, preco, imagem }) {
    const [adicionado, setAdicionado] = useState(false);

    const precoFormatado = Number(preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return (
        <Card>
            <Imagem src={imagem} alt={nome} />
            <Tag>{tag}</Tag>
            <NomeCard>{nome}</NomeCard>
            <Descricao>{descricao}</Descricao>
            <Preco>{precoFormatado}</Preco>
            <Botao 
                type="button" 
                $adicionado={adicionado} 
                onClick={() => setAdicionado(!adicionado)}
            >
                {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
            </Botao>
        </Card>
    );
}

export default CardProduto;

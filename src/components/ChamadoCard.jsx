import styled from "styled-components";
import { ChevronLeft, ChevronRight, Trash2 } from "lucide-react";

const LABELS_PRIORIDADE = {
    baixa: "Baixa",
    media: "Média",
    alta: "Alta",
    critica: "Crítica"
};

const ORDEM_STATUS = [
    "aberto",
    "em-analise",
    "causa-raiz",
    "resolvido"
]

const Card = styled.article`
    background-color: ${({ theme }) => theme.colors.bg};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-left: 4px solid ${({ theme, $prioridade }) => theme.colors.prioridade[$prioridade] || theme.colors.border};
    border-radius: ${({ theme }) => theme.radius};

    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;

    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;

    &:hover {
        background-color: ${({ theme }) => theme.colors.surfaceHover};
    }
`;

const CardHeader = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5rem;

    h3 {
        font-size: 0.95rem;
        font-weight: 600;
        color: ${({ theme }) => theme.colors.text};
        line-height: 1.3;
    }
`;

const Badge = styled.span`
    color: ${({ theme, $prioridade }) => theme.colors.prioridade[$prioridade]};
    border: 1px solid ${({ theme, $prioridade }) => theme.colors.prioridade[$prioridade]};
    border-radius: 999px;

    padding: 0.15rem 0.55rem;
    font-size: 0.7rem;
    font-weight: 600;
    white-space: nowrap;
`;

const Descricao = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.45;
`;

const Footer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.5rem;
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textMuted};
`;

const Acoes = styled.div`
display: flex;
align-items: center;
gap: 0.35rem;
`;

const BotaoMover = styled.button`
background: transparent;
color: ${({ theme }) => theme.colors.textMuted};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.3rem;

display: flex;
align-items: center;
gap: 0.4rem;

font-size: 0.85rem;
font-weight: 500;
transition: all 0.2s ease;

&:hover{
color: ${({ theme }) => theme.colors.text};
border-color: ${({ theme }) => theme.colors.primary};
background-color: rgba(244, 63, 94, 0.08);
}
`;

export function ChamadoCard({ chamado, onMover, onExcluir, onSelecionar }) {
    const indiceAtual = ORDEM_STATUS.indexOf(chamado.status)

    return (
        <Card $prioridade={chamado.prioridade} onClick={() => onSelecionar(chamado)}>
            <CardHeader>
                <h3>{chamado.problema}</h3>
                <Badge $prioridade={chamado.prioridade}>
                    {LABELS_PRIORIDADE[chamado.prioridade] || chamado.prioridade}
                </Badge>
            </CardHeader>

            <Descricao>{chamado.descricao}</Descricao>

            <Footer>
                <span>Aberto por {chamado.autor}</span>
                <Acoes onClick={(e) => e.stopPropagation()}>
                    {indiceAtual > 0 && <BotaoMover onClick={() => onMover(chamado.id, ORDEM_STATUS[indiceAtual - 1])}> <ChevronLeft size={16} /> </BotaoMover>}
                    {indiceAtual < ORDEM_STATUS.length - 1 && <BotaoMover onClick={() => onMover(chamado.id, ORDEM_STATUS[indiceAtual + 1])} > <ChevronRight size={16} /> </BotaoMover>}
                    {<BotaoMover title="Excluir chamado" onClick={() => onExcluir(chamado.id)} > <Trash2 size={16} /> </BotaoMover>}
                </Acoes>
            </Footer>
        </Card>
    );
}
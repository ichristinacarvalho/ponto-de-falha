import styled from "styled-components";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { NovoChamadoModal } from "../components/NovoChamadoModal";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

const COLUNAS = [{
    id: "aberto",
    titulo: "Aberto"
},
{
    id: "em-analise",
    titulo: "Em análise"
},
{
    id: "causa-raiz",
    titulo: "Causa raiz"
},
{
    id: "resolvido",
    titulo: "Resolvido"
}
]

const Container = styled.main`
width: 100%;
max-width: 1400px;
margin: 0 auto;
padding: 2rem;
`;

const TopBar = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
flex-wrap: wrap;
gap: 1rem;
margin-bottom: 1.5rem;
`;

const NewTicket = styled.button`
background-color: ${({ theme }) => theme.colors.primary};
color: ${({ theme }) => theme.colors.text};
border: none;
border-radius: ${({ theme }) => theme.radius};

padding: 0.65rem 1.2rem;
font-size: 0.9rem;
font-weight: 600;

display: flex;
align-items: center;
justify-content: center;
gap: 0.5rem;
transition: all 0.2s ease;

&:hover{
background-color: ${({ theme }) => theme.colors.primaryHover}
};
`;

const Board = styled.section`
display: grid;
grid-template-columns: repeat(4, 1fr);
gap: 1.25rem;
align-items: start;

@media(max-width: 1024px){
grid-template-columns: repeat(2, 1fr);
}

@media(max-width: 600px){
grid-template-columns: 1fr;
}
`;

const Column = styled.div`
background-color: ${({ theme }) => theme.colors.surface};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 1.1rem;
min-height: 520px;

display: flex;
flex-direction: column;
gap: 0.85rem;

@media(max-width: 600px){
min-height: 240px;
}
`;

const ColumnHeader = styled.div`
display: flex;
align-items: center;
justify-content: space-between;

padding-bottom: 0.75rem;
border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Counter = styled.span`
background-color: ${({ theme }) => theme.colors.accent};
color: ${({ theme }) => theme.colors.textMuted};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: 999px;

padding: 0.15rem 0.6rem;
font-size: 0.75rem;
font-weight: 600;
line-height: 1.2;
text-align: center;
`;

export function Kanban() {
const [modalAberto, setModalAberto] = useState(false);

    return (
        <Container>
            <TopBar>
                <div>
                    <h1>Kanban de Chamados</h1>
                </div>
                <NewTicket onClick={ () => setModalAberto(true)}>Novo chamado<Plus size={16} /></NewTicket>
            </TopBar>
            <Board>
                {COLUNAS.map((coluna) => (
                <Column key={coluna.id}>
                <ColumnHeader>
                <h2>{coluna.titulo}</h2>
                <Counter>0</Counter>
                </ColumnHeader>
                </Column>
            ))}
            </Board>
            {modalAberto && <NovoChamadoModal onClose={() => setModalAberto(false)}/>}
        </Container>
    )
}
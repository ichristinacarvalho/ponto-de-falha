import styled from "styled-components";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { NovoChamadoModal } from "../components/NovoChamadoModal";
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { ChamadoCard } from "../components/ChamadoCard";
import { DetalhesChamadoModal } from "../components/DetalhesChamadoModal";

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
}];

const FILTROS_PRIORIDADE = [{
    id: "todas",
    titulo: "Todas"
},
{
    id: "baixa",
    titulo: "Baixa"
},
{
    id: "media",
    titulo: "Média"
},
{
    id: "alta",
    titulo: "Alta"
},
{
    id: "critica",
    titulo: "Crítica"
}];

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

const Filtros = styled.div`
display: flex;
align-items: center;
flex-wrap: wrap;
gap: 0.5rem;

margin-bottom: 1.5rem;
`;

const BotaoFiltro = styled.button`
border-radius: 999px;
border: 1px solid ${({ theme, $ativo }) => ($ativo ? theme.colors.primary : theme.colors.border)};
background: ${({ theme, $ativo }) => ($ativo ? theme.colors.primary : theme.colors.surface)};
color: ${({ theme, $ativo }) => ($ativo ? theme.colors.text : theme.colors.textMuted)};

font-size: 0.85rem;
font-weight: 500;

padding: 0.4rem 0.9rem;
transition: all 0.2s ease;
`;

export function Kanban() {
    const [modalAberto, setModalAberto] = useState(false);
    const [chamados, setChamados] = useState([]);
    const [filtroPrioridade, setFiltroPrioridade] = useState("todas");
    const [chamadoSelecionado, setChamadoSelecionado] = useState(null);

    useEffect(() => {
        const q = query(collection(db, "chamados"), orderBy("criadoEm", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const lista = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setChamados(lista);
        });
        return () => unsubscribe();
    }, []);

    async function moverChamado(id, novoStatus) {
        try {
            const chamadoRef = doc(db, "chamados", id);
            await updateDoc(chamadoRef, { status: novoStatus });

        } catch (error) {
            console.error("Não foi possível mover entre as tabelas.", error)
        }
    }

    async function excluirChamado(id) {
        const confirmou = window.confirm("Tem certeza que deseja excluir esse chamado?")
        if (!confirmou) {
            return;
        }

        try {
            const apagarChamado = doc(db, "chamados", id);
            await deleteDoc(apagarChamado);

        } catch (error) {
            console.error("Erro ao excluir o chamado.", error)
        }
    }

    const chamadosFiltrados = filtroPrioridade === "todas" ? chamados : chamados.filter((chamado) => chamado.prioridade === filtroPrioridade);

    return (
        <Container>
            <TopBar>
                <div>
                    <h1>Kanban de Chamados</h1>
                </div>
                <NewTicket onClick={() => setModalAberto(true)}>Novo chamado<Plus size={16} /></NewTicket>
            </TopBar>
            <Filtros>
                {FILTROS_PRIORIDADE.map((filtro) => (
                    <BotaoFiltro key={filtro.id} $ativo={filtroPrioridade === filtro.id} onClick={() => setFiltroPrioridade(filtro.id)} >{filtro.titulo}</BotaoFiltro>
                ))}
            </Filtros>
            <Board>
                {COLUNAS.map((coluna) => {
                    const chamadosDaColuna = chamadosFiltrados.filter(
                        (chamado) => chamado.status === coluna.id
                    );

                    return (
                        <Column key={coluna.id}>
                            <ColumnHeader>
                                <h2>{coluna.titulo}</h2>
                                <Counter>{chamadosDaColuna.length}</Counter>
                            </ColumnHeader>
                            {chamadosDaColuna.map((chamado) => (
                                <ChamadoCard key={chamado.id} chamado={chamado} onMover={moverChamado} onExcluir={excluirChamado} onSelecionar={setChamadoSelecionado} />
                            ))}
                        </Column>
                    );
                })}
            </Board>
            {modalAberto && <NovoChamadoModal onClose={() => setModalAberto(false)} />}
            {chamadoSelecionado && <DetalhesChamadoModal chamado={chamadoSelecionado} onClose={() => setChamadoSelecionado(null)} />}
        </Container>
    )
}
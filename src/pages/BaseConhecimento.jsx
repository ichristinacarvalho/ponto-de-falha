import styled from "styled-components";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot, doc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { NovoArtigoModal } from "../components/NovoArtigoModal";
import { ArtigoCard } from "../components/ArtigoCard";
import { DetalhesArtigoModal } from "../components/DetalhesArtigoModal";

const CATEGORIAS = [
    { id: "todos", label: "Todas" },
    { id: "infra", label: "Infraestrutura" },
    { id: "autenticacao", label: "Autenticação" },
    { id: "integracoes", label: "Integrações" },
    { id: "banco", label: "Banco de dados" },
    { id: "frontend", label: "Front-end" },
];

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

const NewArticle = styled.button`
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
background-color: ${({ theme }) => theme.colors.primaryHover};
}
`;

const EmptyState = styled.div`
text-align: center;
padding: 3rem 1.5rem;
border: 1px dashed ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};
color: ${({ theme }) => theme.colors.textMuted};
`;

const GridArtigos = styled.section`
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 1.25rem;

@media(max-width:1024px){
grid-template-columns: repeat(2, 1fr);
}

@media(max-width:600px){
grid-template-columns: 1fr;
}
`;

const CategoryFilters = styled.div`
display: flex; 
flex-wrap: wrap; 
gap: 0.5rem; 
margin-bottom: 1.5rem;
`;

const FilterPill = styled.button`
border-radius: 999px; 
padding: 0.45rem 0.95rem; 
font-size: 0.85rem;

background-color: ${({ theme, $ativo }) => ($ativo ? theme.colors.primary : theme.colors.surface)};
border: 1px solid ${({ theme, $ativo }) => ($ativo ? theme.colors.primary : theme.colors.border)};
color: ${({ theme, $ativo }) => ($ativo ? "#ffffff" : theme.colors.textMuted)};

cursor: pointer;
outline: none; 
transition: all 0.2s ease;
`;

export function BaseConhecimento() {
    const [artigos, setArtigos] = useState([]);
    const [modalAberto, setModalAberto] = useState(false);
    const [categoriaSelecionada, setCategoriaSelecionada] = useState("todos");
    const [artigoSelecionado, setArtigoSelecionado] = useState(null);

    useEffect(() => {
        const q = query(collection(db, "artigos"), orderBy("criadoEm", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const lista = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setArtigos(lista);
        });
        return () => unsubscribe();
    }, []);

    async function handleExcluirArtigo(id) {
        if (!window.confirm("Deseja excluir este artigo?")) return;
        await deleteDoc(doc(db, "artigos", id));
        setArtigoSelecionado(null);
    }

    const artigosFiltrados =
        categoriaSelecionada === "todos"
            ? artigos
            : artigos.filter((artigo) => artigo.categoria === categoriaSelecionada);

    return (
        <Container>
            <TopBar>
                <h1>Base de Conhecimento</h1>
                <NewArticle onClick={() => setModalAberto(true)}>Novo artigo<Plus size={16} /></NewArticle>
            </TopBar>

            <CategoryFilters>
                {CATEGORIAS.map((cat) => (
                    <FilterPill
                        key={cat.id}
                        type="button"
                        $ativo={categoriaSelecionada === cat.id}
                        onClick={() => setCategoriaSelecionada(cat.id)}
                    >
                        {cat.label}
                    </FilterPill>
                ))}
            </CategoryFilters>

            {artigosFiltrados.length === 0
                ? <EmptyState>
                    {artigos.length === 0
                        ? "Nenhum artigo cadastrado ainda."
                        : "Nenhum artigo encontrado nesta categoria."}
                </EmptyState>
                : <GridArtigos>
                    {artigosFiltrados.map((artigo) => (
                        <ArtigoCard
                            artigo={artigo}
                            key={artigo.id}
                            onClick={() => setArtigoSelecionado(artigo)}
                        />
                    ))}
                </GridArtigos>}
            {modalAberto && <NovoArtigoModal onClose={() => setModalAberto(false)} />}
            {artigoSelecionado && (
                <DetalhesArtigoModal
                    artigo={artigoSelecionado}
                    onClose={() => setArtigoSelecionado(null)}
                    onExcluir={handleExcluirArtigo}
                />
            )}
        </Container>
    )
}

import styled from "styled-components";
import { X, Trash2 } from "lucide-react";

const LABELS_CATEGORIA = {
    infra: "Infraestrutura",
    autenticacao: "Autenticação",
    integracoes: "Integrações",
    banco: "Banco de dados",
    frontend: "Front-end",
};

const Overlay = styled.div`
position: fixed;
inset: 0;
z-index: 1000;

background-color: rgba(0, 0, 0, 0.65);
backdrop-filter: blur(4px);

padding: 1rem;

display: flex;
align-items: center;
justify-content: center;
`;

const ModalCard = styled.div`
background-color: ${({ theme }) => theme.colors.surface};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};
box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);

width: 100%;
max-height: 90vh;
max-width: 680px;
padding: 1.75rem;
overflow-y: auto;

display: flex;
flex-direction: column;
gap: 1.25rem;
`;

const ModalHeader = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
margin-bottom: 1.25rem;
`;

const CloseButton = styled.button`
background: transparent;
border: none;
color: ${({ theme }) => theme.colors.textMuted};

padding: 0.25rem;
cursor: pointer;
line-height: 0;

display: flex;
align-items: center;
justify-content: center;
transition: color 0.2s ease;

&:hover {
    color: ${({ theme }) => theme.colors.text};
}
`;

const Badge = styled.span`
font-size: 0.75rem;
font-weight: 500;
padding: 0.25rem 0.6rem;

background-color: ${({ theme }) => theme.colors.bg};
border: 1px solid ${({ theme }) => theme.colors.border};
color: ${({ theme }) => theme.colors.textMuted};
border-radius: 999px;
white-space: nowrap;
`;

const Meta = styled.div`
display: flex; 
align-items: center; 
gap: 0.75rem; 
flex-wrap: wrap;
`;

const Secao = styled.section`
background-color: ${({ theme }) => theme.colors.bg}; 
border: 1px solid ${({ theme }) => theme.colors.border}; 
border-radius: ${({ theme }) => theme.radius}; 

padding: 1rem; 

display: flex; 
flex-direction: column; 
gap: 0.45rem;
`;

const SecaoTitulo = styled.h3`
font-size: 0.8rem; 
text-transform: uppercase; 
letter-spacing: 0.05em; 
color: ${({ theme }) => theme.colors.textMuted};
`;

const SecaoTexto = styled.p`
white-space: pre-wrap;
line-height: 1.6;
`;

const Footer = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
gap: 0.75rem;
margin-top: 0.5rem;
`;

const DeleteButton = styled.button`
background: transparent;
color: #ef4444;
border: 1px solid rgba(239, 68, 68, 0.35);
border-radius: ${({ theme }) => theme.radius};

padding: 0.6rem 1rem;
font-size: 0.875rem;
font-weight: 500;
cursor: pointer;

display: flex;
align-items: center;
gap: 0.45rem;
transition: all 0.2s ease;

&:hover {
    background-color: rgba(239, 68, 68, 0.1);
}
`;

const FecharButton = styled.button`
background-color: ${({ theme }) => theme.colors.primary};
color: #ffffff;
border: none;
border-radius: ${({ theme }) => theme.radius};

padding: 0.65rem 1.25rem;
font-size: 0.9rem;
font-weight: 600;
cursor: pointer;
margin-left: auto;
transition: background-color 0.2s ease;

&:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
}
`;

export function DetalhesArtigoModal({ artigo, onClose, onExcluir }) {
    if (!artigo) return null;

    return (
        <Overlay onClick={onClose}>
            <ModalCard onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <h2>{artigo.titulo}</h2>
                    <CloseButton type="button" onClick={onClose}>
                        <X size={20} />
                    </CloseButton>
                </ModalHeader>

                <Meta>
                    <Badge>
                        {LABELS_CATEGORIA[artigo.categoria] || artigo.categoria}
                    </Badge>
                    <span>Por: {artigo.autor}</span>
                </Meta>

                <Secao>
                    <SecaoTitulo>Sintoma</SecaoTitulo>
                    <SecaoTexto>{artigo.sintoma}</SecaoTexto>
                </Secao>

                <Secao>
                    <SecaoTitulo>Causa Raiz</SecaoTitulo>
                    <SecaoTexto>{artigo.causaRaiz}</SecaoTexto>
                </Secao>

                <Secao>
                    <SecaoTitulo>Solução</SecaoTitulo>
                    <SecaoTexto>{artigo.solucao}</SecaoTexto>
                </Secao>

                <Footer>
                    {onExcluir && (
                        <DeleteButton
                            type="button"
                            onClick={() => onExcluir(artigo.id)}
                        >
                            <Trash2 size={16} />
                            Excluir
                        </DeleteButton>
                    )}

                    <FecharButton type="button" onClick={onClose}>
                        Fechar
                    </FecharButton>
                </Footer>
            </ModalCard>
        </Overlay>
    );
}

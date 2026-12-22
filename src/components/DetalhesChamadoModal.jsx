import { X } from "lucide-react";
import styled from "styled-components";
import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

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
max-width: 500px;
padding: 1.75rem;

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

const Form = styled.form`
display: flex;
flex-direction: column;
gap: 1rem;
`;

const Field = styled.div`
display: grid;
gap: 0.4rem;
`;

const Textarea = styled.textarea`
width: 100%;
background-color: ${({ theme }) => theme.colors.bg};
color: ${({ theme }) => theme.colors.text};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.7rem 0.9rem;
font-size: 0.925rem;
font-family: inherit;
transition: border-color 0.2s ease;

min-height: 110px;
resize: vertical;

&::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.7;
}

&:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
}
`;

const Actions = styled.div`
display: flex;
align-items: center;
justify-content: flex-end;
gap: 0.75rem;
margin-top: 0.5rem;
`;

const CancelButton = styled.button`
background: transparent;
color: ${({ theme }) => theme.colors.textMuted};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.65rem 1.15rem;
font-size: 0.9rem;
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.textMuted};
    background-color: rgba(255, 255, 255, 0.04);
}
`;

const SubmitButton = styled.button`
background-color: ${({ theme }) => theme.colors.primary};
color: #ffffff;
border: none;
border-radius: ${({ theme }) => theme.radius};

padding: 0.65rem 1.25rem;
font-size: 0.9rem;
font-weight: 600;
cursor: pointer;
transition: background-color 0.2s ease;

&:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
}
`;

export function DetalhesChamadoModal({ chamado, onClose }) {
    const [causaRaiz, setCausaRaiz] = useState(chamado?.causaRaiz || "");
    const [solucao, setSolucao] = useState(chamado?.solucao || "");

    if (!chamado) return null;

    async function handleSalvar(e) {
        e.preventDefault();

        try {
            const chamadoRef = doc(db, "chamados", chamado.id);
            await updateDoc(chamadoRef, { causaRaiz, solucao });
            onClose();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <Overlay onClick={onClose}>
            <ModalCard onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <h2>{chamado.problema}</h2>
                    <CloseButton type="button" onClick={onClose}>
                        <X size={20} />
                    </CloseButton>
                </ModalHeader>

                <p>{chamado.descricao}</p>

                {chamado.autor && (
                    <span>Aberto por: {chamado.autor}</span>
                )}

                <Form onSubmit={handleSalvar}>
                    <Field>
                        <label htmlFor="causaRaiz">Análise da causa raiz</label>
                        <Textarea
                            id="causaRaiz"
                            value={causaRaiz}
                            onChange={(e) => setCausaRaiz(e.target.value)}
                            placeholder="Descreva a causa raiz identificada para o incidente..."
                        />
                    </Field>

                    <Field>
                        <label htmlFor="solucao">Solução</label>
                        <Textarea
                            id="solucao"
                            value={solucao}
                            onChange={(e) => setSolucao(e.target.value)}
                            placeholder="Descreva os passos aplicados para resolver o problema..."
                        />
                    </Field>

                    <Actions>
                        <CancelButton onClick={onClose} type="button">
                            Cancelar
                        </CancelButton>
                        <SubmitButton type="submit">
                            Salvar
                        </SubmitButton>
                    </Actions>
                </Form>
            </ModalCard>
        </Overlay>
    );
}

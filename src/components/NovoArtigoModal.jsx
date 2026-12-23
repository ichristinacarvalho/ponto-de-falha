import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import styled from "styled-components";
import { X } from "lucide-react";
import { db } from "../services/firebase";
import { useAuth } from "../contexts/AuthContext";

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
max-width: 580px;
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

const Form = styled.form`
display: flex;
flex-direction: column;
gap: 1rem;
`;

const Field = styled.div`
display: grid;
gap: 0.4rem;
`;

const Input = styled.input`
width: 100%;
background-color: ${({ theme }) => theme.colors.bg};
color: ${({ theme }) => theme.colors.text};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.7rem 0.9rem;
font-size: 0.925rem;
font-family: inherit;
transition: border-color 0.2s ease;

&::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.7;
}

&:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
}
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

const Select = styled.select`
width: 100%;
background-color: ${({ theme }) => theme.colors.bg};
color: ${({ theme }) => theme.colors.text};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.7rem 0.9rem;
font-size: 0.925rem;
font-family: inherit;
cursor: pointer;
transition: border-color 0.2s ease;

&:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
}

option {
    background-color: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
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

export function NovoArtigoModal({ onClose }) {
    const [titulo, setTitulo] = useState("");
    const [categoria, setCategoria] = useState("infra");
    const [sintoma, setSintoma] = useState("");
    const [causaRaiz, setCausaRaiz] = useState("");
    const [solucao, setSolucao] = useState("");
    const { user } = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await addDoc(collection(db, "artigos"),
                {
                    titulo,
                    categoria,
                    sintoma,
                    causaRaiz,
                    solucao,
                    autor: user?.displayName || user?.email,
                    criadoEm: serverTimestamp()
                });
            onClose();
        } catch (error) {
            console.error("Erro ao adicionar.", error)
        }
    }

    return (
        <Overlay onClick={onClose}>
            <ModalCard onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <h2>Novo artigo</h2>
                    <CloseButton type="button" onClick={onClose}>
                        <X size={20} />
                    </CloseButton>
                </ModalHeader>

                <Form onSubmit={handleSubmit}>
                    <Field>
                        <label htmlFor="titulo">Título</label>
                        <Input name="titulo"
                            id="titulo"
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            placeholder="Ex: Correção de Gateway Timeout (504) no checkout"
                            required />
                    </Field>

                    <Field>
                        <label htmlFor="categoria">Categoria</label>
                        <Select name="categoria"
                            id="categoria"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}>
                            <option value="infra">Infraestrutura</option>
                            <option value="autenticacao">Autenticação</option>
                            <option value="integracoes">Integrações</option>
                            <option value="banco">Banco de dados</option>
                            <option value="frontend">Front-end</option>
                        </Select>
                    </Field>

                    <Field>
                        <label htmlFor="sintoma">Sintoma</label>
                        <Textarea name="sintoma"
                            id="sintoma"
                            value={sintoma}
                            onChange={(e) => setSintoma(e.target.value)}
                            placeholder="Descreva o que o usuário vê, mensagens de erro, códigos HTTP e comportamento observado..."
                            required
                        ></Textarea>
                    </Field>

                    <Field>
                        <label htmlFor="causa">Causa Raiz</label>
                        <Textarea name="causa"
                            id="causa"
                            value={causaRaiz}
                            onChange={(e) => setCausaRaiz(e.target.value)}
                            placeholder="Explique a origem técnica da falha (ex: gargalo no banco, limite de requisições, configuração)..."
                            required
                        ></Textarea>
                    </Field>

                    <Field>
                        <label htmlFor="solucao">Solução</label>
                        <Textarea name="solucao"
                            id="solucao"
                            value={solucao}
                            onChange={(e) => setSolucao(e.target.value)}
                            placeholder="Liste o passo a passo da correção, comandos executados e como validar que voltou ao normal..."
                            required
                        ></Textarea>
                    </Field>

                    <Actions>
                        <CancelButton type="button" onClick={onClose}>Cancelar</CancelButton>
                        <SubmitButton type="submit">Salvar</SubmitButton>
                    </Actions>

                </Form>
            </ModalCard>
        </Overlay>
    )
}
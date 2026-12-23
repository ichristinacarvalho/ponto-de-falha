import { X } from "lucide-react";
import styled from "styled-components";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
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

export function NovoChamadoModal({ onClose }) {
    const [problema, setProblema] = useState("");
    const [descricao, setDescricao] = useState("");
    const [prioridade, setPrioridade] = useState("media");
    const { user } = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await addDoc(collection(db, "chamados"), {
                problema,
                descricao,
                prioridade,
                status: "aberto",
                autor: user.displayName,
                autorId: user.uid,
                criadoEm: serverTimestamp()
            });
            onClose();
        } catch (erro) {
            console.error("Erro ao criar chamado.", erro);
        }
    }

    return (
        <Overlay>
            <ModalCard>
                <ModalHeader>
                    <h2>Novo chamado</h2>
                    <CloseButton onClick={onClose}><X size={20} /></CloseButton>
                </ModalHeader>
                <Form onSubmit={handleSubmit}>

                    <Field>
                        <label htmlFor="problema">Problema</label>
                        <Input id="problema"
                            name="problema"
                            placeholder="Ex: Lentidão na consulta ao banco de produção"
                            required
                            type="text"
                            value={problema} onChange={(e) => setProblema(e.target.value)} />
                    </Field>

                    <Field>
                        <label htmlFor="descricao">Descrição</label>
                        <Textarea id="descricao"
                            name="descricao"
                            placeholder="Informe o ambiente afetado, horário de início e evidências..."
                            required
                            value={descricao} onChange={(e) => setDescricao(e.target.value)} />
                    </Field>

                    <Field>
                        <label htmlFor="prioridade">Prioridade</label>
                        <Select id="prioridade" name="prioridade" value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
                            <option value="baixa">Baixa</option>
                            <option value="media">Média</option>
                            <option value="alta">Alta</option>
                            <option value="critica">Crítica</option>
                        </Select>
                    </Field>
                    <Actions>
                        <CancelButton type="button" onClick={onClose}>Cancelar</CancelButton>
                        <SubmitButton type="submit">Criar chamado</SubmitButton>
                    </Actions>
                </Form>
            </ModalCard>
        </Overlay>
    )
}
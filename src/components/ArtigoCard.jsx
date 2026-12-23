import styled from "styled-components";

const LABELS_CATEGORIA = {
    infra: "Infraestrutura",
    autenticacao: "Autenticação",
    integracoes: "Integrações",
    banco: "Banco de dados",
    frontend: "Front-end",
};

const Card = styled.article`
background-color: ${({ theme }) => theme.colors.surface};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 1.25rem;

display: flex;
flex-direction: column;
gap: 0.75rem;

cursor: pointer;
transition: transform 0.2s ease, border-color 0.2s ease;

&:hover{
transform: translateY(-2px);
border-color: ${({ theme }) => theme.colors.primary};
}
`;

const CardHeader = styled.div`
display: flex;
align-items: flex-start;
justify-content: space-between;
gap: 0.75rem;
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

const Sintoma = styled.p`
color: ${({ theme }) => theme.colors.textMuted};
font-size: 0.875rem;

display: -webkit-box;
-webkit-line-clamp: 3;
-webkit-box-orient: vertical;
overflow: hidden;
`;

const CardFooter = styled.div`
margin-top: auto;
padding-top: 0.75rem;
font-size: 0.8rem;

color: ${({ theme }) => theme.colors.textMuted};
border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export function ArtigoCard({ artigo, onClick }) {
    return (
        <Card onClick={onClick}>
            <CardHeader>
                <h3>{artigo.titulo}</h3>
                <Badge>{LABELS_CATEGORIA[artigo.categoria] || artigo.categoria}</Badge>
            </CardHeader>
            <Sintoma>{artigo.sintoma}</Sintoma>
            <CardFooter>
                Por: {artigo.autor}
            </CardFooter>
        </Card>
    )
}
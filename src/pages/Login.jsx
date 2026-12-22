import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../contexts/AuthContext";
import {
    LogIn,
    Activity,
    Loader2,
    GitBranch,
    BookOpen,
    Webhook,
} from "lucide-react";

const PageWrapper = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

/* LADO ESQUERDO */
const ShowcaseSide = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  background-image: radial-gradient(
    rgba(255, 255, 255, 0.05) 1px,
    transparent 1px
  );
  background-size: 24px 24px;

  padding: 3rem 4rem;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2.5rem;
  position: relative;
  overflow: hidden;

  @media (max-width: 900px) {
    display: none;
  }
`;

const BrandHeader = styled.div`
  width: 100%;
  max-width: 520px;

  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.15rem;
`;

const IconBadge = styled.div`
  width: 40px;
  height: 40px;

  border-radius: 10px;
  background-color: rgba(244, 63, 94, 0.12);
  border: 1px solid rgba(244, 63, 94, 0.25);
  color: ${({ theme }) => theme.colors.primary};

  display: flex;
  align-items: center;
  justify-content: center;
`;

const HeroContent = styled.div`
  width: 100%;
  max-width: 520px;

  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const HeroTitle = styled.h2`
  font-size: 2.25rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const HeroDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};

  font-size: 1.05rem;
  line-height: 1.6;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  margin-top: 0.5rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;

  padding: 1rem;

  border-radius: ${({ theme }) => theme.radius};
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid ${({ theme }) => theme.colors.border};

  svg {
    color: ${({ theme }) => theme.colors.primary};
    flex-shrink: 0;
    margin-top: 2px;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  strong {
    font-size: 0.95rem;
  }

  span {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const ShowcaseFooter = styled.p`
  width: 100%;
  max-width: 520px;
  font-size: 0.85rem;

  color: ${({ theme }) => theme.colors.textMuted};
`;

/* LADO DIREITO: Área de Login */
const LoginSide = styled.section`
  padding: 2rem;
  min-height: 100vh;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 900px) {
    justify-content: space-between;
    padding: 2rem 1.5rem;
  }
`;

const MobileOnlyHeader = styled.header`
  display: none;

  @media (max-width: 900px) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    max-width: 420px;
    font-weight: 700;
    font-size: 1.15rem;
  }
`;

const MobileOnlyFooter = styled.footer`
  display: none;

  @media (max-width: 900px) {
    display: block;
    width: 100%;
    max-width: 420px;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textMuted};
    text-align: center;
  }
`;

const LoginBox = styled.div`
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const LoginTitle = styled.h1`
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const LoginSubtitle = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.95rem;
  line-height: 1.5;
`;

const LoginButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  border: none;
  border-radius: ${({ theme }) => theme.radius};

  padding: 1rem 1.5rem;
  width: 100%;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 0.5rem;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.primaryHover};
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.8rem;
  margin-top: 0.5rem;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.border};
  }
`;

export function Login() {
    const { loginWithGoogle } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    async function handleLogin() {
        try {
            setIsLoading(true);
            await loginWithGoogle();
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <PageWrapper>
            <ShowcaseSide>
                <BrandHeader>
                    <IconBadge>
                        <Activity size={20} />
                    </IconBadge>
                    <span>Ponto de Falha</span>
                </BrandHeader>

                <HeroContent>
                    <HeroTitle>
                        Do incidente à causa raiz, sem perder o contexto.
                    </HeroTitle>
                    <HeroDescription>
                        Plataforma de suporte técnico N2 que conecta triagem em Kanban,
                        documentação viva e automações em tempo real.
                    </HeroDescription>

                    <FeatureList>
                        <FeatureItem>
                            <GitBranch size={20} />
                            <div>
                                <strong>Fluxo Kanban N2</strong>
                                <span>
                                    Aberto &rarr; Em Análise &rarr; Causa Raiz &rarr; Resolvido
                                </span>
                            </div>
                        </FeatureItem>

                        <FeatureItem>
                            <BookOpen size={20} />
                            <div>
                                <strong>Base de Conhecimento Integrada</strong>
                                <span>
                                    Vincule soluções documentadas diretamente aos chamados.
                                </span>
                            </div>
                        </FeatureItem>

                        <FeatureItem>
                            <Webhook size={20} />
                            <div>
                                <strong>Automação via Webhooks + n8n</strong>
                                <span>
                                    Disparo automático de alertas a cada mudança de status.
                                </span>
                            </div>
                        </FeatureItem>
                    </FeatureList>
                </HeroContent>

                <ShowcaseFooter>
                    Projeto de Portfólio &bull; Isabella Carvalho
                </ShowcaseFooter>
            </ShowcaseSide>

            <LoginSide>
                <MobileOnlyHeader>
                    <IconBadge>
                        <Activity size={20} />
                    </IconBadge>
                    <span>Ponto de Falha</span>
                </MobileOnlyHeader>

                <LoginBox>
                    <div>
                        <LoginTitle>Acessar painel</LoginTitle>
                        <LoginSubtitle>
                            Entre com sua conta Google para gerenciar chamados e consultar a
                            base técnica.
                        </LoginSubtitle>
                    </div>

                    <LoginButton onClick={handleLogin} disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 size={20} /> Conectando...
                            </>
                        ) : (
                            <>
                                Entrar com o Google <LogIn size={20} />
                            </>
                        )}
                    </LoginButton>

                    <Divider>Autenticação segura via Google</Divider>
                </LoginBox>

                <MobileOnlyFooter>
                    Projeto de Portfólio &bull; Isabella Carvalho
                </MobileOnlyFooter>
            </LoginSide>
        </PageWrapper>
    );
}

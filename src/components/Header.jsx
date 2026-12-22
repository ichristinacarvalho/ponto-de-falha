import styled from "styled-components";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, Activity, Kanban, BookOpen } from "lucide-react";
import { NavLink } from "react-router-dom";

const HeaderContainer = styled.header`
background-color: ${({ theme }) => theme.colors.surface};
border-bottom: 1px solid ${({ theme }) => theme.colors.border};

padding: 0.75rem 2rem;

display: flex;
align-items: center;
justify-content: space-between;
gap: 1rem;

@media (max-width: 768px) {
    padding: 0.75rem 1rem;
}
`;

const Brand = styled.div`
display: flex;
align-items: center;
gap: 0.65rem;
font-size: 1.05rem;
font-weight: 700;
letter-spacing: -0.01em;

span {
    @media (max-width: 650px) {
    display: none;
    }
}
`;

const UserArea = styled.div`
display: flex;
align-items: center;
gap: 0.85rem;
`;

const UserName = styled.span`
color: ${({ theme }) => theme.colors.textMuted};
font-size: 0.875rem;

@media (max-width: 600px) { display: none; }
`;

const LogoutButton = styled.button`
background: transparent;
color: ${({ theme }) => theme.colors.textMuted};
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};

padding: 0.45rem 0.9rem;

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

const IconBadge = styled.div`
width: 34px;
height: 34px;

border-radius: ${({theme}) => theme.radius};
background-color: rgba(244, 63, 94, 0.12); 
border: 1px solid rgba(244, 63, 94, 0.25);
color: ${({ theme }) => theme.colors.primary};

display: flex;
align-items: center;
justify-content: center;
flex-shrink: 0;
`;

const Nav = styled.nav`
display: flex;
align-items: center;
gap: 0.25rem;
padding: 0.25rem;

background-color: rgba(0, 0, 0, 0.25);
border: 1px solid ${({ theme }) => theme.colors.border};
border-radius: ${({ theme }) => theme.radius};
`;

const NavItem = styled(NavLink)`
text-decoration: none;
color: ${({ theme }) => theme.colors.textMuted};
font-size:0.875rem;
font-weight: 500;

padding:0.45rem 0.9rem;

border: 1px solid ${({ theme }) => theme.colors.border};
border-radius:${({ theme }) => theme.radius};

display: flex;
align-items: center;
gap: 0.5rem;
transition: all 0.2s ease;

svg {
    transition: color 0.2s ease;
}

&:hover{
color: ${({ theme }) => theme.colors.text};
background-color: rgba(255, 255, 255, 0.04);
}

&.active{
background-color: ${({ theme }) => theme.colors.surface};
color: ${({ theme }) => theme.colors.text};
font-weight: 600;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

svg {
    color: ${({ theme }) => theme.colors.primary};
}
}
`;

export function Header() {
    const { user, logout } = useAuth();

    return (
        <HeaderContainer>
            <Brand>
                <IconBadge>
                    <Activity size={20} />
                </IconBadge>
                <span>Ponto de Falha</span></Brand>
            <Nav>
                <NavItem to="/" end>
                    <Kanban size={16} />
                    Chamados
                </NavItem>
                <NavItem to="/base" end>
                    <BookOpen size={16} />
                    Base de Conhecimento
                </NavItem>
            </Nav>
            <UserArea>
                <UserName>{user.displayName}</UserName>
                <LogoutButton onClick={logout}><LogOut size={16} /> Sair</LogoutButton>
            </UserArea>
        </HeaderContainer>
    )
}
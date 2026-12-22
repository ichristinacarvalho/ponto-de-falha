import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
*{
margin: 0;
padding: 0;
box-sizing: border-box;
}

body{
font-family: system-ui, -apple-system, sans-serif;
background-color: ${({ theme }) => theme.colors.bg};
color: ${({ theme }) => theme.colors.text};
}

button,
input,
select,
textarea{
font: inherit;
color: inherit;
}

button{
cursor: pointer;
}

a{
color: inherit;
text-decoration: none;
}
`;
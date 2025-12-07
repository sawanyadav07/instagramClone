import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
*{ box-sizing: border-box; }
html,body,#root{ height:100%; }
body{
margin:0;
background: ${({ theme }) => theme.colors.background};
color: ${({ theme }) => theme.colors.text};
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
-webkit-font-smoothing:antialiased;
-moz-osx-font-smoothing:grayscale;
}
a{ color:inherit; text-decoration:none }
`;



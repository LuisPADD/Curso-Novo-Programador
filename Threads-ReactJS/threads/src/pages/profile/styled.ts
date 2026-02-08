import styled, {createGlobalStyle} from "styled-components";

export const GlobalStyle = createGlobalStyle`
    

    body {
        margin: 0;
        padding: 0;
        background-color: #101010;
        display: flex;
        justify-content: center;
    }
`;

export const Container = styled.div`
   display: flex;
   width: 620px;
   flex-direction: column;
   justify-content: center;
   align-items:center;
   padding-top: 27px;

`;

export const Logo = styled.img`
    width: 100%;
    max-width: 30px;

`;

export const Header = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    margin-top: 40px;

`;

export const DivNome = styled.div`
    display: flex;
    flex: 1;

    width:100%;
    flex-direction: column;
    justify-content: center;
`;

export const DivFoto = styled.div`
    display: flex;
    flex: 1;
    flex-direction: row;
    justify-content: flex-end;
    align-items: flex-start;

`;

export const Nome = styled.h1`
    font-size: 24px;
    color: #f3f5f7;
    font-family: "Roboto", sans-serif;
    font-weight: 500;
    text-decoration: none;
    margin-top: 5px;
    margin: 0;
    border: 0;
`;

export const NomePerfil = styled.h2`
    font-size: 14px;
    color: #f3f5f7;
    font-family: "Roboto", sans-serif;
    font-weight: 100;
    text-decoration: none;
    margin: 0;
    border: 0;
`;

export const BotaoThreads = styled.button`
    color: #616161;
    height: 15px !important;
    border-radius: 15px; 
    font-family: "Roboto", sans-serif;
    background-color: #3a3a3a;
    border: 0;
    font-size: 10px;
    letter-spacing: 0.2px;
    margin-left: 5px;
    cursor: pointer;
`;

export const DivNomePerfil = styled.div`
    display: flex;
    flex: 1;
    flex-direction: row;
`;

export const FotoPerfil = styled.img`
    border-radius: 50%;
    width: 100%;
    max-width: 85px; 
`;

export const Biografia = styled.div`
    display: flex;
    flex-direction: column;
`;

export const TextoBiografia = styled.h3`
    margin: 0;
    border: 0;
    font-family: "Roboto", sans-serif;
    font-size: 15px;
`;
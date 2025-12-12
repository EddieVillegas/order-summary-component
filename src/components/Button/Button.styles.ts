import { styled } from "styled-components";

export const StylesButton = styled.button`
    color: white;
    border-radius: 11px;
    padding: 1rem;
    width: 100%;
    margin-bottom: 32px;
    cursor: pointer;
    font-size: 16px;
    font-family: "Red Hat Display", sans-serif;
    font-optical-sizing: auto;
    font-weight: 900;
    font-style: normal;
    border: none;
    outlinr: none
`

export const StylesProceedButton = styled(StylesButton)`
    background-color: var(--blue700);
    box-shadow: 0 20px 20px rgba(0,0,0,0.19);
`

export const StylesCancelButton = styled(StylesButton)``
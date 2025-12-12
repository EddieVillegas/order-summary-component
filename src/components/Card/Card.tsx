import { StylesCard, StylesCardContent } from './Card.styles'

type Props = {
    children: React.ReactNode
}

export default function Card({
    children
}: Props
){
    return(
        <StylesCard>
            {children}
        </StylesCard>
    )
}

Card.Content = function CardContent({
    children
}: Props
){
    return(
        <StylesCardContent>
            {children}
        </StylesCardContent>
    )
}
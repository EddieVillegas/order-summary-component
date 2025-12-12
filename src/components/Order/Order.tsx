import {
    TitleOrderStyles, 
    DescriptionOrderStyles 
} from "./Order.styles";

export default function Order(){
    return(
        <>
            <TitleOrderStyles className="red-hat-display-black">
                Order Summary
            </TitleOrderStyles>
            <DescriptionOrderStyles className="red-hat-display-medium">
                You can now listen to millions of songs, audiobooks, and podcasts on any device anywhere you like!
            </DescriptionOrderStyles>
        </>
    )
}
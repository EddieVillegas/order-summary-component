import { PlanStyles } from "./Plan.styles"

export default function Plan(){
    return (
        <PlanStyles>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", alignContent: "center"}}>
                <img src="./icon-music.svg" alt="icon music" style={{ display: "block", width: "48px", height: "48px"}}/>
                <div>
                    <p style={{ 
                        color: "var(--blue950)", 
                        fontFamily: "Red Hat Display",
                        fontWeight: "900",
                        fontStyle: "normal",
                    }}>
                        Annual Plan
                    </p>
                    <p style={{color: "var(--gray)"}}>$59.99/year</p>
                </div>
            </div>
            <p style={{ 
                color: "var(--blue700)",
                fontFamily: "Red Hat Display",
                fontWeight: 700,
                fontStyle: "normal" 
            }}>Change</p>
        </PlanStyles>
    )
}
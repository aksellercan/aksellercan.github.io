import BasicComponent from "../../../components/generators/BasicComponent"
import portfolioStructure from "../../../assets/json/portfolio_spec.json"

export default function portfolioWebsite() {
    return <BasicComponent formattedParagraphTextsList={portfolioStructure} />
}
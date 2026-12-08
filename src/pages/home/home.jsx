import Education from '../../components/me/education'
import Myself from '../../components/me/myself'
import ProjectLinks from '../../components/projects/ProjectLinks'
import Languages from '../../components/skills/languages'

export default function Home() {
    return <>
        <Myself />

        <Education />
        <ProjectLinks />
        <Languages />
    </>
}
import { Link } from 'react-router-dom'
import Github from '../../components/projects/Github'

export default function Projects() {

    return <>
        <p> <Link as={Link} to={'/projects/rtop_spec'}>rtop documentation</Link></p>
        <p> <Link as={Link} to={'/projects/portfolio_spec'}>This website's BTS</Link></p>
        <Github />
    </>
}
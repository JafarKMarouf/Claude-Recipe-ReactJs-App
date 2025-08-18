import chefLogo from '../../assets/chef-logo.png';

export default function Header(props) {
    return (
        <header className={`shadow ${props.isDarkMode ? 'bg-warning' : 'bg-success'}`}>
            <img
                className='shadow'
                src={chefLogo} alt="Chef Logo"/>
            <h1>Chef Claude</h1>
        </header>
    )
}
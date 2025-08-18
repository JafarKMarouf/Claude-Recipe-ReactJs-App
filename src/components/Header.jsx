import chefLogo from '../../assets/chef-logo.png';

export default function Header() {
    return (
        <header className='shadow'>
            <img
                className='shadow'
                src={chefLogo} alt="Chef Logo"/>
            <h1>Chef Claude</h1>
        </header>
    )
}
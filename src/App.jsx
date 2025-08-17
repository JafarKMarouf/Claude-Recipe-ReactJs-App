import avatar from '../assets/profile.jpeg';
import emptyStar from '../assets/star-of-favorites-outline.png';
import filledStar from '../assets/star.png';
import {useState} from "react";

export function App() {
    const [contact, setContact] = useState({
        firstName: "Joe",
        lastName: "Doe",
        email: "joe.doe@example.com",
        phone: '+1 (212) 555-212',
        isFavorite: false,
    });

    const toggleFavorite = () => setContact((prevContact) => {
        if (!prevContact || typeof prevContact !== 'object') {
            return {isFavorite: true}; // or your default state
        }

        return {
            ...prevContact,
            isFavorite: !prevContact.isFavorite,
        }
    })

    return (<>
        <div className="col-md-6 col-lg-4 mb-4">
            <article className='card shadow border-0'>
                <img className='card-img-top border-0'
                     src={avatar}
                     alt='avatar'
                     style={{objectFit: 'cover'}}
                />

                <div className='card-body text-center p-4'>
                    <div className="mb-3">
                        <button className='btn border-0 rounded-circle p-2'
                                style={{width: '40px', height: '40px'}}
                                onClick={toggleFavorite}
                                aria-label={contact.isFavorite ? 'Add to Favorite' : 'Remove from Favorite'}
                                aria-pressed={contact.isFavorite}
                        >
                            <img src={contact.isFavorite ? filledStar : emptyStar}
                                 className='w-100'
                                 alt={contact.isFavorite ? 'Filled Star ' : 'Empty Star'}/>
                        </button>
                    </div>

                    <h1 className="h5 mb-3 fw-bold text-dark">{contact.firstName} {contact.lastName}</h1>

                    <p className="text-muted mb-2">
                        <i className="bi bi-telephone me-2"></i>
                        {contact.phone}
                    </p>

                    <p className="text-muted mb-4">
                        <i className="bi bi-envelope me-2"></i>
                        {contact.email}
                    </p>
                </div>
            </article>
        </div>
    </>)
}

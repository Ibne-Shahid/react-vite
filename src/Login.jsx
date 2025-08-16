import './Login.css'

const userSocial = {
    facebook: 'https://www.facebook.com/anas.bin.shahid.168960',
    facebookAccount: 'Anas Bin Shahid',
    instagram: 'https://www.instagram.com/ibne.shahid17/',
    instagramAccount: 'ibne.shahid17'
}

function Button() {
    return (
        <>
            <div className="buttons">
                <button><a href={userSocial.facebook} target='_blank'>{userSocial.facebookAccount}</a></button><hr />
                <button><a href={userSocial.instagram} target='_blank'>{userSocial.instagramAccount}</a></button>
            </div>
        </>
    )
}

export default Button;
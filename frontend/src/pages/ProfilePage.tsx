import { useAuth } from '../auth/AuthContext'


function ProfilePage() {

    const { user } = useAuth()

    return (
        <div>
            <button onClick={() => window.history.back()} className="bg-blue-500 text-white p-2 rounded">
                Назад
            </button>
            <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
                {(!user) ? <p>Завантаження...</p> : (
                    <div>
                        <h1 className="text-xl font-bold mb-4 text-center">Profile</h1>
                        <div className="flex flex-col gap-2">
                            <p>First Name: {user.first_name}</p>
                            <p>Last Name: {user.last_name}</p>
                            <p>Email: {user.email}</p>
                            <p>Birth Date: {user.birth_date}</p>
                            <p>About: {user.about}</p>
                            <p>Created at: {new Date(user.created_at).toLocaleDateString('uk-UA')}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}   


export default ProfilePage
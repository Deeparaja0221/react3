import { Link } from "react-router";


function SecondUser() {
    return (
        <div>
            <h1>Name : Guru</h1>

            <Link to="/Users" className="backbtn">Back</Link>
        </div>
    )
}

export default SecondUser;
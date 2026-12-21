import { Link } from "react-router";


function FirstUser() {
    return (
        <div>
            <h1>Name : Deeparaja</h1>
            <Link to="/Users" className="backbtn">Back</Link>
        </div>
    )
}

export default FirstUser;
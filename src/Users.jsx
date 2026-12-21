import { Link } from "react-router";

function Users() {
    return (
        <div>
            <h1>Users</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae illo cum optio possimus laboriosam suscipit hic, nobis ducimus, ipsum in nostrum, explicabo delectus? Quam fugit et, voluptas nihil magnam, incidunt officia similique, nesciunt eum deleniti accusamus obcaecati natus explicabo iure. Eligendi dicta commodi numquam necessitatibus quas eveniet sapiente praesentium dolores. </p>

            <div id="userdiv">
                <ul>
                    <li><Link to="/Users/FirstUser">FirstUser</Link></li>
                    <li><Link to="/Users/SecondUser">SecondUser</Link></li>
                </ul>
            </div>

            <Link to="/" className="backbtn">Back</Link>
        </div>
    )
}


export default Users;
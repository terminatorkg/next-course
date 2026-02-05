import {useEffect, useState} from "react";
import Link from "next/link";
import MainContainer from "../components/MainContainer";




const Users = ({users,children}) => {
    console.log("children->", children)
    // const [users, setUsers] = useState([
    //     {id: 1, name: 'Aziz'},
    //     {id: 2, name: 'Nurzada'},
    // ])
    //
    // useEffect(()=>{
    //
    // },[])
    return (
        <MainContainer keywords={"users next js"}>
            <h1>Список ползователей</h1>
            <ul className="">
                {users.map(user =>
                    <li key={user.id}>
                        <Link href={`/users/${user.id}`}>
                            {user.name}
                        </Link>
                    </li>
                )}
            </ul>
            <div  >
                <Link href={`/`}>
                    <h1 className="text-blue-500 text-1xl font-bold" >Главная страница</h1>
                </Link>
            </div>
            {/*<div className="text-red-500 text-3xl font-bold">*/}
            {/*    Tailwind работает*/}
            {/*</div>*/}
        </MainContainer>
    );
};

export default Users;

export async function getStaticProps(context) {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users  = await  response.json()
    console.log("users->", users)
    return  {
        props: {users},
    }
}

import Link from "next/link";
import A from "../components/A";
import Head from "next/head"
import MainContainer from "../components/MainContainer";


const Index = () => {

    return (


        <MainContainer keywords={"main-page"} >
            <h1>Главная страница</h1>
        </MainContainer>


    );
};

export default Index;
// import A from "../components/A";

// const Index = () => {
//     return (
//         <div className="min-h-screen flex flex-col">
//
//             {/* HEADER / NAVBAR */}
//             <header className="w-full bg-orange-400 p-4">
//                 <nav className="flex gap-4">
//                     <A href="/" text="Home" />
//                     <A href="/users" text="Пользователи" />
//                     <A href="/about" text="О нас" />
//                 </nav>
//             </header>
//
//             {/* CONTENT */}
//             <main className="flex-1 p-6">
//                 <h1 className="text-2xl font-bold">Главная страница</h1>
//             </main>
//
//         </div>
//     );
// };
//
// export default Index;


